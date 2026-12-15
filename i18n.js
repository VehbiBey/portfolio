/* ==========================================================================
   Mehmet Vehbi Demir — TR / EN Dil Çeviri Sözlüğü (i18n)
   ========================================================================== */

(function () {
  'use strict';

  const STORAGE_KEY = 'mvd-lang';

  const EN = {
    'meta.title.home': 'Mehmet Vehbi Demir — Software Developer | Backend, Mobile & Automation',
    'meta.title.faturaBot': 'Fatura Noktası — Trendyol Invoice & Mikro Portal Automation | Mehmet Vehbi Demir',

    'nav.about': 'About',
    'nav.skills': 'Skills',
    'nav.experience': 'Experience & Education',
    'nav.projects': 'Projects',
    'nav.certs': 'Certificates',
    'nav.contact': 'Contact',

    'mobile.navTitle': 'NAVIGATION',
    'mobile.about': '<span class="mono">01</span>About',
    'mobile.skills': '<span class="mono">02</span>Skills',
    'mobile.experience': '<span class="mono">03</span>Experience &amp; Education',
    'mobile.projects': '<span class="mono">04</span>Projects',
    'mobile.certs': '<span class="mono">05</span>Certificates',
    'mobile.contact': '<span class="mono">06</span>Contact',

    'footer.location': 'Bandırma, Balıkesir',
    'footer.top': 'BACK TO TOP',

    'preloader.meta': 'MVD // PORTFOLIO',
    'preloader.subtitle': 'SOFTWARE DEVELOPMENT / BACKEND, MOBILE & AUTOMATION',

    'hero.location': 'BANDIRMA, BALIKESİR',
    'hero.subtitle': 'BACKEND, MOBILE & AUTOMATION',
    'hero.lead': 'I am a senior Management Information Systems student focused on backend systems, mobile app development, and business process automation using Python, FastAPI, Flutter, and SQL. Through projects like ‘Fatura Noktası’, ‘İyi Ki’, and ‘CampusHub’, I turn ideas into production-ready software while leading university technology communities.',
    'hero.ctaProjects': 'Explore Projects',
    'hero.ctaContact': 'Get in Touch',
    'hero.panel.titleLabel': 'TITLE',
    'hero.panel.titleVal': 'Software Developer — Backend, Mobile & Automation',
    'hero.panel.eduLabel': 'EDUCATION',
    'hero.panel.eduVal': 'Bandırma Onyedi Eylül University',
    'hero.panel.activeLabel': 'ACTIVE PROJECT',
    'hero.panel.activeVal': 'Fatura Noktası (Trendyol Invoice Automation Bot)',
    'hero.panel.linksLabel': 'LINKS',

    'about.title': 'About',
    'about.tag': 'PROFILE SUMMARY',
    'about.p1': 'I am a senior Management Information Systems (MIS) student specializing in software development—particularly backend architectures, process automation bots, and cross-platform mobile applications (Python, FastAPI, Playwright, Flutter, SQL). I combine strong technical execution with team coordination and organizational leadership gained as Vice President and President across university communities.',
    'about.p2': 'By taking active engineering and product roles in projects like ‘Fatura Noktası’, ‘İyi Ki’, and ‘CampusHub’, I translate theoretical knowledge into concrete software products while continuously learning and shipping within the GitHub ecosystem.',
    'about.locKey': 'LOCATION',
    'about.locVal': 'Bandırma, Balıkesir',
    'about.langKey': 'LANGUAGES',
    'about.langVal': 'Turkish, English (B2)',
    'about.emailKey': 'EMAIL',
    'about.phoneKey': 'PHONE',

    'skills.title': 'Technical Skills',
    'skills.tag': 'SKILL MATRIX',
    'skills.cat1.code': 'CAT // 01',
    'skills.cat1.title': 'Languages & Frameworks',
    'skills.cat2.code': 'CAT // 02',
    'skills.cat2.title': 'Backend, Automation & Version Control',
    'skills.cat3.code': 'CAT // 03',
    'skills.cat3.title': 'Tools & Technologies',
    'skills.cat4.code': 'CAT // 04',
    'skills.cat4.title': 'Management & Languages',
    'skills.tag.projMgmt': 'Project Management',
    'skills.tag.teamwork': 'Teamwork',
    'skills.tag.analytical': 'Analytical Thinking',
    'skills.tag.tr': 'Turkish',
    'skills.tag.en': 'English B2',

    'exp.title': 'Experience & Education',
    'exp.tag': 'TIMELINE',
    'exp.subA': '<span class="mono">A //</span> Work &amp; Community Experience',
    'exp.subB': '<span class="mono">B //</span> Education',
    'exp.1.date': '10/2024 – Present',
    'exp.1.badge': 'ACTIVE',
    'exp.1.role': 'Vice President',
    'exp.1.org': 'Circassian Culture Community — Bandırma Onyedi Eylül University',
    'exp.1.p1': 'Serving as Vice President of the Circassian Culture Community at Bandırma Onyedi Eylül University.',
    'exp.1.p2': 'Planned cultural events aligned with the community vision and managed end-to-end project coordination.',
    'exp.1.p3': 'Created the concept and led operational execution for heritage initiatives such as “Nartların Eseri” to preserve and promote traditional crafts.',
    'exp.1.p4': 'Took strategic decision-making and team leadership responsibilities across folk dance team organization, member onboarding, and community events.',
    'exp.2.date': '09/2025 – 11/2025',
    'exp.2.role': 'Community President & Founding Member',
    'exp.2.org': 'BANÜ Teknofest Community',
    'exp.2.p1': 'Defined the community’s annual objectives, vision, and strategic roadmap while leading the executive board and sub-teams.',
    'exp.2.p2': 'Oversaw software, mobile app, and technology project teams at a high level, providing required resources and mentorship networks.',
    'exp.2.p3': 'Managed relationships with university administration, academic advisors, and external stakeholders (sponsors, speakers) to expand community impact.',
    'exp.3.date': '01/2025 – 06/2025',
    'exp.3.role': 'Vice President & Founding Member',
    'exp.3.org': 'BANÜ Teknofest Community',
    'exp.3.p1': 'Led the founding stage of the community, actively shaping its vision, strategy, and core team structure.',
    'exp.3.p2': 'Served as Project Coordinator for establishing and guiding software and technology competition teams preparing for Teknofest.',
    'exp.3.p3': 'Organized end-to-end workshops, seminars, and project development events to increase campus-wide tech awareness.',
    'exp.4.date': '11/2023 – 06/2024',
    'exp.4.role': 'Computer Instructor',
    'exp.4.org': 'Kariyer.net — Robotics Coding & Illustration Instruction',
    'exp.4.p1': 'Delivered robotics coding and digital illustration courses to students aged 8–18.',
    'exp.4.p2': 'Planned and taught lesson curricula focused on algorithmic thinking, problem-solving, and creative design.',
    'exp.4.p3': 'Closely monitored student progress and provided one-on-one mentorship for technical projects.',

    'edu.1.date': '09/2023 – Present',
    'edu.1.role': 'Ömer Seyfettin Faculty of Applied Sciences – Management Information Systems',
    'edu.1.org': 'Bandırma Onyedi Eylül University',
    'edu.1.loc': 'Bandırma, Balıkesir',
    'edu.2.date': '09/2019 – 06/2023',
    'edu.2.role': 'Anatolian Imam Hatip High School',
    'edu.2.org': 'Simav Anadolu İmam Hatip Lisesi — Valedictorian (1st Place)',
    'edu.2.loc': 'Kütahya, Turkey',

    'proj.title': 'Projects',
    'proj.tag': 'SELECTED WORK',
    'proj.filter.all': 'All',
    'proj.filter.auto': 'Python & Automation',
    'proj.filter.flutter': 'Flutter & Mobile',
    'proj.filter.backend': 'Backend & Architecture',
    'proj.filter.product': 'Product & Venture',
    'proj.filter.mgmt': 'Project Management',

    'proj.1.date': '2026 – Present',
    'proj.1.type': 'Automation & Web Application • v1.0.2',
    'proj.1.badge': '06 SCREENSHOTS',
    'proj.1.title': 'Trendyol Invoice & Mikro Portal Automation Bot',
    'proj.1.role': 'Software Developer — End-to-End Architecture & Automation',
    'proj.1.li1': 'Built an end-to-end automation platform connecting Trendyol Seller (Partner) API with the Mikro Group e-Archive Invoice Portal, managing orders through the <code>PENDING → DRAFT → APPROVED → COMPLETED</code> lifecycle with one-click batch issuing, approval, and PDF upload.',
    'proj.1.li2': 'Engineered Playwright browser automation for draft creation, approval, and official e-Archive PDF downloads on the Mikro/GİB portal, backed by bidirectional live API verification to catch already-invoiced or cancelled/returned Trendyol orders and prevent duplicate invoicing.',
    'proj.1.li3': 'Designed a live SLA warning engine tracking Turkey’s 7-day statutory invoicing deadline (VUK 231/5) alongside a dynamic no-code product/variant mapping module inside the web dashboard.',
    'proj.1.li4': 'Added a full-size e-Archive PDF preview modal with cent-level amount verification, bcrypt/JWT authentication, a 7-day TTL archive cleanup service, and per-store Telegram alerts on a FastAPI, SQLAlchemy (SQLite/PostgreSQL), TailwindCSS, and Alpine.js stack.',
    'proj.1.cta': 'View Details & Screenshots',

    'proj.2.date': '01/2026 – Present',
    'proj.2.type': 'Personal Project',
    'proj.2.title': 'İyi Ki',
    'proj.2.role': 'Mobile App Developer',
    'proj.2.li1': 'Built an end-to-end mobile application helping users track loved ones’ special dates via a minimalist calendar interface while saving personalized gift notes and memories.',
    'proj.2.li2': 'Implemented a high-performance cross-platform architecture with Flutter SDK and integrated Google Play Games Services (Saved Games) for user authentication and cloud data sync.',
    'proj.2.li3': 'Applied “Security by Design” principles so user data remains strictly in local storage and user-controlled secure cloud spaces.',
    'proj.2.li4': 'Completed light/dark themes, custom notification sounds, promo-code-based Premium entitlements, and Local Notifications, and managed Google Play Store release workflows.',

    'proj.3.date': '11/2025 – 12/2025',
    'proj.3.type': 'Venture Project',
    'proj.3.title': 'CampusHub',
    'proj.3.role': 'Founder & Product Manager',
    'proj.3.li1': 'Led end-to-end ideation, research, and project scoping for CampusHub, a unified platform enabling university students to discover and track campus events in real time.',
    'proj.3.li2': 'Conducted market research, target audience analysis, and strategic planning to define the application’s core MVP requirements.',
    'proj.3.li3': 'Produced detailed promotional video scripts and pitch materials to communicate the venture’s vision to prospective users and stakeholders.',
    'proj.3.tag1': 'Product Management',
    'proj.3.tag2': 'MVP',
    'proj.3.tag3': 'Market Research',
    'proj.3.tag4': 'Strategic Planning',

    'proj.4.date': '30/04/2025',
    'proj.4.type': 'ÜNİDES 2nd Term Project',
    'proj.4.videoBadge': 'YOUTUBE • 4K FULL RECORDING',
    'proj.4.videoHint': 'CLICK TO PLAY ▶',
    'proj.4.title': '“Geçmişten Sahnelenen Miras” Theater Production',
    'proj.4.role': 'Project Coordinator',
    'proj.4.li1': 'Authored the concept, grant proposal, and budget/resource plan from scratch under the ÜNİDES 2nd Term support program, successfully securing project approval.',
    'proj.4.li2': 'Directed end-to-end operational coordination including cast selection, rehearsal scheduling, and backstage logistics.',
    'proj.4.li3': 'Performed onstage as part of the cast alongside administrative leadership, contributing directly to the artistic delivery and cultural heritage presentation.',
    'proj.4.li4': 'Combined desk planning with real-time stage crisis management to deliver a well-attended live cultural production.',
    'proj.4.tag1': 'Project Management',
    'proj.4.tag2': 'Operational Coordination',
    'proj.4.tag3': 'Budget Planning',
    'proj.4.tag4': 'Crisis Management',
    'proj.4.cta': 'Watch 4K Full Recording on YouTube',

    'certs.title': 'Seminars & Certificates',
    'certs.tag': '8 RECORDS',
    'certs.1': 'C# Programming Language Complete Training Set',
    'certs.2': 'Modern Web Development Course | Beginner to Advanced',
    'certs.3': 'Linux Operating Systems in Cybersecurity',
    'certs.4': 'Introduction to Cybersecurity',
    'certs.5': 'Learning SQL Server with Applications: A to Z',
    'certs.6': 'Introduction to Firewalls',
    'certs.7': '101: HTML Certificate',
    'certs.8': '201: HTML5 & CSS Certificate',

    'contact.title': 'Contact',
    'contact.tag': 'DIRECT ACCESS',
    'contact.lead': 'For backend, mobile app, and automation projects or collaboration opportunities, copy my email address in one click or reach out via my social profiles.',
    'contact.emailLabel': 'EMAIL (CLICK TO COPY)',
    'contact.copyBtn': 'COPY',
    'contact.phoneName': 'Phone',
    'contact.locName': 'Location',
    'contact.locHandle': 'Bandırma, Balıkesir',

    /* Fatura Bot Detay Sayfası */
    'fb.back': 'BACK TO PROJECTS',
    'fb.eyebrow1': 'PROJECT // 01',
    'fb.eyebrow2': '2026 – PRESENT',
    'fb.eyebrow3': 'FATURA NOKTASI v1.0.2',
    'fb.titleHtml': 'Trendyol Invoice &amp;<br /><span class="hero__title-accent">Mikro Portal Automation</span>',
    'fb.lead': 'An end-to-end automation platform eliminating manual e-Archive invoice drafting, approval, and PDF uploading for every Trendyol order. Connects the Trendyol Seller API with the Mikro Group / GİB e-Archive Portal inside one live command center, monitors VUK 231/5 deadlines, issues invoices with zero cent deviation, and prevents duplicate billing.',
    'fb.ctaGallery': 'Inspect Screenshots',
    'fb.ctaRepo': 'GitHub Repository',
    'fb.spec.roleLabel': 'ROLE & SCOPE',
    'fb.spec.roleVal': 'End-to-End Architecture, Backend & Automation',
    'fb.spec.lifeLabel': 'LIFECYCLE',
    'fb.spec.stackLabel': 'CORE STACK',
    'fb.spec.uiLabel': 'INTERFACE & OUTPUT',
    'fb.spec.uiVal': '6 Module Screens • Dark & Light Theme • Live Stream',

    'fb.arch.title': 'System Architecture & Solution',
    'fb.arch.tag': 'TECHNICAL ARCHITECTURE',
    'fb.arch.1.code': 'MODULE // 01',
    'fb.arch.1.title': 'Bidirectional Live API Verification',
    'fb.arch.1.desc': 'Maintains real-time sync with Trendyol Partner API to detect already-invoiced, cancelled, or returned orders prior to execution, completely preventing duplicate invoices.',
    'fb.arch.2.code': 'MODULE // 02',
    'fb.arch.2.title': 'Playwright e-Archive Portal Engine',
    'fb.arch.2.desc': 'Automates draft creation, tax/amount validation, approval, official PDF retrieval, and Trendyol invoice upload on the Mikro Group / GİB portal individually or in bulk.',
    'fb.arch.3.code': 'MODULE // 03',
    'fb.arch.3.title': 'VUK 231/5 SLA & Product Mapping',
    'fb.arch.3.descHtml': 'Tracks the statutory 7-day invoicing deadline per order with live countdowns, surfaces critical orders under the <code>Urgent</code> filter, and enables zero-code product/variant mapping.',
    'fb.arch.4.code': 'MODULE // 04',
    'fb.arch.4.title': 'Multi-Device Lock & Security',
    'fb.arch.4.descHtml': 'Uses an atomic <code>is_processing</code> lock to prevent concurrent invoicing across devices, paired with bcrypt/JWT authentication, Cloudflare Tunnel protection, 7-day TTL cleanup, and Telegram alerts.',

    'fb.gal.title': 'Screenshots & Modules',
    'fb.gal.tag': '06 IMAGES • DETAILED VIEW',
    'fb.gal.zoom': 'FULLSCREEN',
    'fb.gal.1.mod': 'AUTHENTICATION & SECURE ACCESS',
    'fb.gal.1.title': 'Secure Login & Session Management (Dark Theme)',
    'fb.gal.1.descHtml': 'The <strong>Fatura Noktası v1.0.2</strong> login screen protected with bcrypt password hashing and JWT session management. Features 7-day “Remember me” persistence for operators, live encrypted session and Cloudflare Tunnel security status at the bottom, and an instant Light/Dark theme toggle at the top right.',
    'fb.gal.1.t1': 'bcrypt & JWT',
    'fb.gal.1.t2': 'Cloudflare Tunnel Protection',
    'fb.gal.1.t3': '7-Day Session',
    'fb.gal.1.t4': 'Theme Switcher',

    'fb.gal.2.mod': 'MAIN OPERATIONS PANEL & LIVE STREAM',
    'fb.gal.2.title': 'Trendyol e-Archive Invoice Center & Live Stream (Dark Theme)',
    'fb.gal.2.descHtml': 'The primary operations cockpit governing the entire invoicing lifecycle. Top KPI cards summarize <em>Pending Orders</em>, <em>Issued / Approved</em>, <em>Processing (Locked)</em>, and <em>Error / Cancelled</em> counts with live stream status. The left sidebar links Corporate (VKN), Draft Invoices, Uploaded to Trendyol, System Logs, Users, Accounting &amp; Summary, and Stores while monitoring live <strong>Supabase</strong> and <strong>e-Archive Portal</strong> health at the bottom. Order rows feature VUK 231/5 remaining-day badges (e.g. urgent <code>2 days left</code>), search/filtering, and status-aware one-click actions.',
    'fb.gal.2.t1': 'Live Stream',
    'fb.gal.2.t2': 'VUK 231/5 Countdown',
    'fb.gal.2.t3': 'Status-Aware Actions',
    'fb.gal.2.t4': 'Supabase & Portal Monitor',

    'fb.gal.3.mod': 'DETAIL DRAWER & BATCH ACTIONS',
    'fb.gal.3.title': 'Order Detail Drawer & Batch Action Bar',
    'fb.gal.3.descHtml': 'Combines single-order inspection with high-volume batch operations. Selecting an order opens the right-hand <strong>Order &amp; Invoice Detail</strong> drawer displaying store info, Grand Total, Subtotal, and Calculated VAT breakdown, Individual (TCKN) / Corporate (VKN) buyer details, and line items with quick <code>Issue Invoice</code>, <code>Preview</code>, and <code>Sync</code> buttons. Checking multiple rows activates the floating bottom batch bar for one-click <code>Create Draft</code>, <code>Batch Issue &amp; Upload</code>, <code>Sync</code>, and <code>Reset</code> commands.',
    'fb.gal.3.t1': 'Subtotal & VAT Breakdown',
    'fb.gal.3.t2': 'Batch Issue & Upload',
    'fb.gal.3.t3': 'Draft Creation',
    'fb.gal.3.t4': 'Slide-Over Detail Drawer',

    'fb.gal.4.mod': 'e-ARCHIVE PREVIEW & AMOUNT VERIFICATION',
    'fb.gal.4.title': 'e-Archive Invoice Preview & Amount Verification Modal',
    'fb.gal.4.descHtml': 'A full-size preview modal for auditing official or draft e-Archive invoices without leaving the dashboard. The engine cross-checks Trendyol order totals against portal-calculated subtotal and VAT to the exact kuruş, rendering the <strong>AMOUNT VERIFIED (0.00 TL DEVIATION)</strong> badge at top right. Displays seller/buyer VKN-TCKN details, document number, unit price excl. VAT, tax rate, and payable total with instant <code>Print / Open in New Tab</code> PDF output.',
    'fb.gal.4.t1': '0.00 TL Deviation Check',
    'fb.gal.4.t2': 'Full-Size Preview',
    'fb.gal.4.t3': 'Print / Open PDF',
    'fb.gal.4.t4': 'Subtotal & VAT Ledger',

    'fb.gal.5.mod': 'LIGHT THEME & OPERATIONAL CLARITY',
    'fb.gal.5.title': 'High-Contrast Light Theme Interface',
    'fb.gal.5.descHtml': 'Designed for bright office environments and extended daytime accounting and e-commerce shifts. Powered by TailwindCSS and Alpine.js, all status badges, SLA urgency labels, and KPI summary cards switch instantaneously into a crisp, high-contrast light palette.',
    'fb.gal.5.t1': 'TailwindCSS & Alpine.js',
    'fb.gal.5.t2': 'Instant Theme Switch',
    'fb.gal.5.t3': 'High Contrast',
    'fb.gal.5.t4': 'Operations-First UX',

    'fb.gal.6.mod': 'SUPPORT & SYSTEM DIAGNOSTICS CENTER',
    'fb.gal.6.title': 'Support & System Diagnostics Center',
    'fb.gal.6.descHtml': 'A built-in <strong>Support &amp; System Diagnostics Center</strong> enabling operations staff to resolve field issues rapidly. The left column provides direct technical and operations channels (WhatsApp, phone, email, one-click copy), while the right FAQ explains the <code>is_processing</code> duplicate lock, “Portal Busy (Other Device)” sync, Supabase timeouts, and order sync troubleshooting. The bottom <strong>System Diagnostics Info</strong> card bundles version, database connectivity, portal availability, and active locked invoice count into a one-click <code>Copy for Support</code> report.',
    'fb.gal.6.t1': 'System Diagnostics Info',
    'fb.gal.6.t2': 'One-Click Report Copy',
    'fb.gal.6.t3': 'Duplicate Lock Guide',
    'fb.gal.6.t4': '24/7 Support Channels',

    'fb.tech.title': 'Technologies Used',
    'fb.tech.tag': 'TECH STACK',
    'fb.nav.back': 'Back to All Projects',
    'fb.nav.contact': 'Contact About Project',
  };

  let currentLang = 'tr';
  let snapshotted = false;

  function snapshotTurkishOriginals() {
    if (snapshotted) return;
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      el.dataset.i18nTr = el.textContent;
    });
    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      el.dataset.i18nTrHtml = el.innerHTML;
    });
    document.body.dataset.titleTr = document.title;
    snapshotted = true;
  }

  function getSavedLanguage() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved === 'en' ? 'en' : 'tr';
    } catch (_) {
      return 'tr';
    }
  }

  function applyLanguage(lang) {
    snapshotTurkishOriginals();
    currentLang = lang === 'en' ? 'en' : 'tr';
    document.documentElement.lang = currentLang;

    const page = document.body.dataset.page || 'home';
    if (currentLang === 'en') {
      const titleKey = page === 'fatura-bot' ? 'meta.title.faturaBot' : 'meta.title.home';
      if (EN[titleKey]) document.title = EN[titleKey];
    } else if (document.body.dataset.titleTr) {
      document.title = document.body.dataset.titleTr;
    }

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.dataset.i18n;
      if (currentLang === 'en' && Object.prototype.hasOwnProperty.call(EN, key)) {
        el.textContent = EN[key];
      } else if (el.dataset.i18nTr !== undefined) {
        el.textContent = el.dataset.i18nTr;
      }
    });

    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const key = el.dataset.i18nHtml;
      if (currentLang === 'en' && Object.prototype.hasOwnProperty.call(EN, key)) {
        el.innerHTML = EN[key];
      } else if (el.dataset.i18nTrHtml !== undefined) {
        el.innerHTML = el.dataset.i18nTrHtml;
      }
    });

    document.querySelectorAll('.lang-toggle-btn').forEach((btn) => {
      const trSpan = btn.querySelector('[data-lang-code="tr"]');
      const enSpan = btn.querySelector('[data-lang-code="en"]');
      if (trSpan) trSpan.classList.toggle('lang-active', currentLang === 'tr');
      if (enSpan) enSpan.classList.toggle('lang-active', currentLang === 'en');
      btn.setAttribute('aria-label', currentLang === 'tr' ? 'Switch language to English' : 'Dili Türkçeye çevir');
    });

    try {
      localStorage.setItem(STORAGE_KEY, currentLang);
    } catch (_) {
      // Ignore storage failures
    }

    document.dispatchEvent(new CustomEvent('mvd:langchange', { detail: { lang: currentLang } }));
  }

  window.MVD_I18N = {
    EN,
    applyLanguage,
    getSavedLanguage,
    getCurrentLanguage: () => currentLang,
  };
})();
