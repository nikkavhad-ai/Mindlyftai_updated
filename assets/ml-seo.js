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

  // ---- Site facts used for AEO / GEO structured data (generated from the live page text) ----
  var DATA = {
    "faq": [
      {
        "q": "What Types of Businesses Can Benefit from MindLyft AI Solutions?",
        "a": "MindLyft AI Serves Organizations Across Industries—From Enterprises and SaaS Teams to Manufacturing, Healthcare, and Education. If Your Teams Handle Repetitive Workflows, Customer Interactions, or Complex Operational Data, Our AI Platforms and Automation Pipelines Streamline Execution and Reduce Overhead."
      },
      {
        "q": "How Long Does Implementation Typically Take?",
        "a": "Implementation Timelines Depend on Scope and Integration Complexity. Focused Workflow Tools and Department Dashboards Typically Deploy in 2–4 Weeks, While Custom Multi-Agent AI Architectures and Full Enterprise Suite Rollouts Take 6–12 Weeks with Clear Phased Milestones."
      },
      {
        "q": "Do I Need Technical Expertise to Use Your Platforms?",
        "a": "No Technical Expertise Is Required. We Design Intuitive, Role-Ready Software Interfaces Across CalibiUpX, Emellos, Awficio HRMS, AwfisHub, CRM, and ERP, Backed by Guided Team Onboarding, Clear Documentation, and Responsive Support."
      },
      {
        "q": "How Do You Ensure Data Security and Privacy?",
        "a": "Security Is Built into Every Layer of Our Architecture. We Apply Role-Based Access Control, Encrypted Data Pipelines, and Flexible Cloud or Private Enterprise Deployment Models so Your Organizational and Client Data Stays Protected."
      },
      {
        "q": "What Kind of Operational ROI Can We Expect?",
        "a": "Most Organizations Realize Measurable Efficiency Gains Within the First 3–6 Months—Including Faster Internal and Customer Coordination, Major Reductions in Manual Tracking, and Real-Time Leadership Visibility Across Departments."
      },
      {
        "q": "Can MindLyft AI Integrate with Our Existing Systems?",
        "a": "Yes. Our Platforms and Custom Automation Pipelines Integrate Cleanly with Your Existing ERP, CRM, Payroll, Database, and Communication Tools via Secure REST APIs and Webhooks Without Disruptive Migrations."
      },
      {
        "q": "How Do You Handle AI Reliability and Human Oversight?",
        "a": "We Build Validation Guardrails, Confidence Thresholds, Audit Trails, and Human-in-the-Loop Approval Checkpoints Directly into Automated Workflows Alongside Continuous Monitoring so Your Teams Retain Full Control."
      },
      {
        "q": "Do You Offer Ongoing Support and Maintenance?",
        "a": "Yes. Every Enterprise Engagement Includes Proactive Monitoring, Regular Software Updates, Model and Performance Optimization, and Dedicated Engineering Support from Our Team in Pune."
      },
      {
        "q": "How Customizable Are Your Products and AI Workflows?",
        "a": "Highly Customizable. Alongside Our Core Product Suite, We Tailor Workflows, Data Connectors, Analytics Views, and Custom Agentic Pipelines Around Your Exact Operational Requirements."
      },
      {
        "q": "What's the Difference Between Your Software Suite and Custom R&D Engineering?",
        "a": "Our Software Suite—Including Emellos, CalibiUpX, Awficio, AwfisHub, MindLyft Finance, Placement Assistance Software, AI-Powered Recruitment Platform, CRM, and ERP—Gives Organizations Ready-to-Deploy Platforms, While Our Services and R&D Labs Engineer Custom AI, Computer Vision, Robotics, and UAV Systems Built for Specialized Applications."
      }
    ],
    "services": [
      {
        "name": "AI Strategy & Consulting",
        "description": "AI Readiness Audits, Use-Case Discovery, ROI Roadmaps and AI Governance."
      },
      {
        "name": "Agentic AI & AI Agents",
        "description": "Autonomous and Multi-Agent Systems That Plan, Use Tools and Act, with Human Approvals."
      },
      {
        "name": "AI Automation & RPA",
        "description": "Workflow Automation and Robotic Process Automation That Remove Repetitive Manual Work."
      },
      {
        "name": "AI Chatbots & Conversational AI",
        "description": "AI Chatbot Development Services for Website, WhatsApp and Voice Agents Covering Sales, Support and Appointment Booking."
      },
      {
        "name": "Custom AI Development",
        "description": "Advanced AI Models Engineered to Deliver Intelligent Solutions Using Your Business Data."
      },
      {
        "name": "SLM / LLM Solutions",
        "description": "Model Selection, Fine-Tuning and Private Deployment of Small and Large Language Models."
      },
      {
        "name": "RAG & Enterprise Knowledge AI",
        "description": "Secure Assistants That Answer from Your Documents and Systems, with Citations."
      },
      {
        "name": "AI-Powered Analytics",
        "description": "Dashboards, Forecasting and Natural-Language Insights from Your Business Data."
      },
      {
        "name": "AI Integration & Software Engineering",
        "description": "Production-Grade APIs, Cloud Deployment and Integration with Your CRM, ERP and Systems."
      },
      {
        "name": "AI Outsourcing & Dedicated Teams",
        "description": "Dedicated AI/ML Engineers and Delivery Teams That Work in Your Time Zone."
      },
      {
        "name": "Website Development",
        "description": "Fast, SEO-Ready Corporate Websites, Landing Pages and E-Commerce Stores."
      },
      {
        "name": "App Development",
        "description": "IOS, Android and Cross-Platform Mobile Apps with AI Features Built in."
      }
    ],
    "products": [
      {
        "slug": "calibupx",
        "name": "CalibiUpX",
        "category": "Placement Assessment Software",
        "description": "Online Assessments That Measure Student Skills and Readiness for Placements."
      },
      {
        "slug": "emellos",
        "name": "Emellos",
        "category": "Email Campaign & Newsletter Marketing",
        "description": "Create Newsletters, Manage Subscriber Lists, Send Email Campaigns, and See What Resonates with Readers."
      },
      {
        "slug": "hrms",
        "name": "Awficio",
        "category": "Human Resource Management System (HRMS)",
        "description": "Handle Employee Records and Day-to-Day HR Work in One System."
      },
      {
        "slug": "department-monitoring-system",
        "name": "AwfisHub",
        "category": "Unified Enterprise Management & Performance Monitoring",
        "description": "One Workspace to Run Teams and Track Company-Wide Performance."
      },
      {
        "slug": "rillet",
        "name": "MindLyft Finance",
        "category": "AI Accountant",
        "description": "Automate Routine Accounting so Finance Teams Can Save Time."
      },
      {
        "slug": "placement-assistance-software",
        "name": "Placement Assistance Software",
        "category": "Placement Management",
        "description": "Manage the Placement Process from Student Profiles Through Job Offers."
      },
      {
        "slug": "ai-powered-recruitment-platform",
        "name": "AI-Powered Recruitment Platform",
        "category": "AI Recruitment",
        "description": "Help Recruiters Find and Shortlist the Right Candidates Faster with AI."
      },
      {
        "slug": "crms",
        "name": "CRM",
        "category": "Education CRM & Admissions Management",
        "description": "Manage Prospective Student Enquiries from Capture Through Counsellor Follow-Up and Admission."
      },
      {
        "slug": "erp",
        "name": "ERP",
        "category": "Education ERP & Institute Management",
        "description": "Run Post-Admission Student, Fee, Course, Batch, and Attendance Workflows in One Institute ERP."
      }
    ],
    "labs": [
      {
        "slug": "ai-lab",
        "name": "AI Lab",
        "description": "Applied AI Research Building Machine Learning, Generative AI Assistants, Autonomous Agents and Real-Time Computer Vision."
      },
      {
        "slug": "robotics",
        "name": "Robotics",
        "description": "Intelligent Robots That Combine Mechanical Design, Embedded Control and AI Perception for Real-World Operation."
      },
      {
        "slug": "drones",
        "name": "Drones",
        "description": "Autonomous Drones with Onboard Perception for Mapping, Inspection and Aerial Intelligence."
      },
      {
        "slug": "app-development",
        "name": "App Development",
        "description": "Fast, Intuitive IOS, Android and Cross-Platform Apps with Built-In AI Capabilities."
      },
      {
        "slug": "software-development",
        "name": "Software Development",
        "description": "Custom Web Platforms, Cloud Backends and Enterprise Systems Built on Clean, Scalable Code."
      },
      {
        "slug": "prototyping",
        "name": "Prototyping",
        "description": "Turning Bold Ideas into Working, Testable Prototypes in Weeks, Not Months."
      },
      {
        "slug": "vr-spatial-computing",
        "name": "VR & Spatial Computing",
        "description": "Immersive 3D Simulations, Digital Twins and Training Environments Powered by Live AI Data."
      }
    ],
    "people": [
      {
        "name": "Mr. Srijan Pal Singh",
        "role": "Honorary Chairman",
        "description": "Former Advisor to President Dr. A.P.J. Abdul Kalam · IIM Ahmedabad Gold Medalist. Scientist, Author, Public Speaker, and Education Innovator. Founder & CEO of the Dr. A.P.J. Abdul Kalam Centre."
      },
      {
        "name": "Mr. Shubham Jadhav",
        "role": "Director · Software Engineer | SGI",
        "description": "Software Engineer with 5 Years of Experience Building AI, Automation, and Scalable Intelligent Systems."
      },
      {
        "name": "Abhishek Mane",
        "role": "Lead AI & Full-Stack Systems Engineer",
        "description": "AI and IT Professional with 3+ Years of Experience Turning Complex Business Needs into Intelligent, Secure, and Scalable Systems."
      },
      {
        "name": "Prajwal Gulhane",
        "role": "Robotics, Vision & Automation Engineer",
        "description": "Builds Production-Ready AI Systems and Agents for Businesses."
      }
    ]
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
    setPageJsonLd(path, seo, url);
  }

  // ---- AEO / GEO: page-level structured data ------------------------------
  // Gives answer engines (Google AI Overviews, ChatGPT, Perplexity, Gemini, Copilot)
  // explicit, quotable facts: FAQs, services, products, labs, people and breadcrumbs.
  var ORG_ID = function () { return location.origin + '/#organization'; };
  var NAMES = { '/portfolio': 'Portfolio', '/products': 'Products', '/services': 'Services', '/rd': 'R&D', '/team': 'Team', '/privacy': 'Privacy Policy', '/terms': 'Terms & Conditions', '/cookies': 'Cookie Policy' };

  function crumbs(path, seo) {
    var items = [{ name: 'Home', url: location.origin + '/' }];
    var m;
    if ((m = path.match(/^\/departments\/([^/]+)$/))) {
      items.push({ name: 'R&D', url: location.origin + '/rd' });
      var lab = DATA.labs.filter(function (l) { return l.slug === m[1]; })[0];
      items.push({ name: lab ? lab.name : seo.title.split(' | ')[0], url: location.origin + path });
    } else if ((m = path.match(/^\/products\/([^/]+)$/))) {
      items.push({ name: 'Products', url: location.origin + '/products' });
      var p = DATA.products.filter(function (x) { return x.slug === m[1]; })[0];
      items.push({ name: p ? p.name : seo.title.split(' | ')[0], url: location.origin + path });
    } else if (/^\/case-studies\//.test(path)) {
      items.push({ name: 'Portfolio', url: location.origin + '/portfolio' });
      items.push({ name: seo.title.split(' | ')[0], url: location.origin + path });
    } else if (path !== '/') {
      items.push({ name: NAMES[path] || seo.title.split(' | ')[0], url: location.origin + path });
    }
    if (items.length < 2) return null;
    return { '@type': 'BreadcrumbList', itemListElement: items.map(function (it, i) { return { '@type': 'ListItem', position: i + 1, name: it.name, item: it.url }; }) };
  }

  function provider() { return { '@id': ORG_ID() }; }
  function serviceNode(name, description, url) {
    return { '@type': 'Service', name: name, description: description, serviceType: name, url: url, provider: provider(), areaServed: ['India', 'Pune', 'Maharashtra'] };
  }
  function productNode(p) {
    return { '@type': 'SoftwareApplication', name: p.name, applicationCategory: 'BusinessApplication', applicationSubCategory: p.category, description: p.description, operatingSystem: 'Web', url: location.origin + '/products/' + p.slug, publisher: provider() };
  }
  function personNode(p) {
    return { '@type': 'Person', name: p.name, jobTitle: p.role, description: p.description, worksFor: provider() };
  }
  function list(name, nodes) {
    return { '@type': 'ItemList', name: name, numberOfItems: nodes.length, itemListElement: nodes.map(function (n, i) { return { '@type': 'ListItem', position: i + 1, item: n }; }) };
  }

  function pageGraph(path, seo, url) {
    var g = [];
    var page = { '@type': 'WebPage', '@id': url + '#webpage', url: url, name: seo.title, description: seo.description, inLanguage: 'en-IN', isPartOf: { '@id': location.origin + '/#website' }, about: provider() };
    if (seo.keywords && seo.keywords.length) page.keywords = seo.keywords.join(', ');
    var m;
    if (path === '/') {
      g.push({ '@type': 'WebSite', '@id': location.origin + '/#website', url: location.origin + '/', name: BRAND, inLanguage: 'en-IN', publisher: provider() });
      g.push({ '@type': 'FAQPage', '@id': url + '#faq', mainEntity: DATA.faq.map(function (f) { return { '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } }; }) });
    } else if (path === '/services') {
      page['@type'] = ['WebPage', 'CollectionPage'];
      g.push(list('MindLyft AI Services', DATA.services.map(function (s) { return serviceNode(s.name, s.description, url); })));
    } else if (path === '/products') {
      page['@type'] = ['WebPage', 'CollectionPage'];
      g.push(list('MindLyft AI Software Products', DATA.products.map(productNode)));
    } else if (path === '/rd') {
      page['@type'] = ['WebPage', 'CollectionPage'];
      g.push(list('MindLyft AI Research Labs', DATA.labs.map(function (l) { return serviceNode(l.name, l.description, location.origin + '/departments/' + l.slug); })));
    } else if (path === '/team' || path === '/portfolio') {
      page['@type'] = ['WebPage', 'AboutPage'];
      var people = path === '/portfolio' ? DATA.people.slice(0, 1) : DATA.people.slice(1);
      g.push(list(path === '/portfolio' ? 'MindLyft AI Leadership' : 'MindLyft AI Team', people.map(personNode)));
    } else if ((m = path.match(/^\/departments\/([^/]+)$/))) {
      var lab = DATA.labs.filter(function (l) { return l.slug === m[1]; })[0];
      if (lab) g.push(serviceNode(lab.name, seo.description, url));
    } else if ((m = path.match(/^\/products\/([^/]+)$/))) {
      var p = DATA.products.filter(function (x) { return x.slug === m[1]; })[0];
      if (p) g.push(productNode(p));
    }
    var bc = crumbs(path, seo);
    if (bc) { page.breadcrumb = bc; }
    g.unshift(page);
    return g;
  }

  function setPageJsonLd(path, seo, url) {
    var el = document.getElementById('ml-seo-page-jsonld');
    if (!el) { el = document.createElement('script'); el.type = 'application/ld+json'; el.id = 'ml-seo-page-jsonld'; document.head.appendChild(el); }
    el.text = JSON.stringify({ '@context': 'https://schema.org', '@graph': pageGraph(path, seo, url) });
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
      '@id': location.origin + '/#organization',
      name: BRAND,
      slogan: 'Intelligence That Inspires. Innovation That Transforms.',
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
