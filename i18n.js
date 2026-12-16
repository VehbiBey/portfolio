/* ==========================================================================
   Mehmet Vehbi Demir — TR / EN Dil Çeviri Sözlüğü (i18n)
   ========================================================================== */

(function () {
  'use strict';

  const STORAGE_KEY = 'mvd-lang';

  const EN = {
    'meta.title.home': 'Mehmet Vehbi Demir — Software Developer | Backend, Mobile & Automation',
    'meta.title.faturaBot': 'Fatura Noktası — Trendyol Invoice & Mikro Portal Automation | Mehmet Vehbi Demir',
    'meta.title.campushub': 'CampusHub — Digital Campus Platform, CRM & AI Content Engine | Mehmet Vehbi Demir',
    'meta.title.iyiKi': 'İyi Ki — Modern Birthday Tracker App | Mehmet Vehbi Demir',

    'nav.about': 'About',
    'nav.skills': 'Skills',
    'nav.experience': 'Experience & Education',
    'nav.projects': 'Projects',
    'nav.certs': 'Certificates',
    'nav.contact': 'Contact',

    'mobile.navTitle': 'Menu',

    'footer.location': 'Bandırma, Balıkesir',
    'footer.top': 'Back to Top',

    'hero.location': 'Bandırma, Balıkesir',
    'hero.subtitle': 'Backend, Mobile & Automation',
    'hero.lead': 'I am a senior Management Information Systems student focused on backend systems, mobile app development, and business process automation using Python, FastAPI, Flutter, and SQL. Through projects like ‘Fatura Noktası’, ‘İyi Ki’, and ‘CampusHub’, I turn ideas into production-ready software while leading university technology communities.',
    'hero.ctaProjects': 'Explore Projects',
    'hero.ctaContact': 'Get in Touch',
    'hero.ctaCv': 'Download CV (PDF)',
    'hero.card.badge': 'Active Project · Fatura Noktası',
    'hero.card.title': 'Trendyol Invoice Automation',
    'hero.card.sub': 'FastAPI · Playwright · Supabase',
    'hero.panel.titleLabel': 'Focus Area',
    'hero.panel.titleVal': 'Software Developer — Backend, Mobile & Automation',
    'hero.panel.eduLabel': 'Education',
    'hero.panel.eduVal': 'Bandırma Onyedi Eylül University',

    'about.title': 'About',
    'about.tag': 'Profile Summary',
    'about.stat1': 'Products & Projects',
    'about.stat2': 'Community Leadership',
    'about.stat3': 'MIS GPA',
    'about.p1': 'I am a senior Management Information Systems (MIS) student specializing in software development—particularly backend architectures, process automation bots, and cross-platform mobile applications (Python, FastAPI, Playwright, Flutter, SQL). I combine strong technical execution with team coordination and organizational leadership gained as Vice President and President across university communities.',
    'about.p2': 'By taking active engineering and product roles in projects like ‘Fatura Noktası’, ‘İyi Ki’, and ‘CampusHub’, I translate theoretical knowledge into concrete software products while continuously learning and shipping within the GitHub ecosystem.',
    'about.locKey': 'Location',
    'about.locVal': 'Bandırma, Balıkesir',
    'about.langKey': 'Languages',
    'about.langVal': 'Turkish, English (B2)',
    'about.emailKey': 'Email',
    'about.phoneKey': 'Phone',

    'skills.title': 'Technical Skills',
    'skills.tag': 'Tech & Capabilities',
    'skills.cat1.title': 'Languages & Frameworks',
    'skills.cat2.title': 'Backend, Automation & Version Control',
    'skills.cat3.title': 'Tools & Technologies',
    'skills.cat4.title': 'Management & Languages',
    'skills.tag.projMgmt': 'Project Management',
    'skills.tag.teamwork': 'Teamwork',
    'skills.tag.analytical': 'Analytical Thinking',
    'skills.tag.tr': 'Turkish',
    'skills.tag.en': 'English B2',

    'exp.title': 'Experience & Education',
    'exp.tag': 'Career & Academic History',
    'exp.subA': 'Work & Community Experience',
    'exp.subB': 'Education',
    'exp.1.date': '10/2024 – Present',
    'exp.1.badge': 'Active',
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
    'proj.tag': 'Selected Work',
    'proj.filter.all': 'All',
    'proj.filter.auto': 'Python & Automation',
    'proj.filter.flutter': 'Flutter & Mobile',
    'proj.filter.backend': 'Backend & Architecture',
    'proj.filter.product': 'Product & Venture',
    'proj.filter.mgmt': 'Project Management',

    'proj.1.date': '2026 – Present',
    'proj.1.type': 'Automation & Web Application • v1.0.2',
    'proj.1.badge': '6 Screenshots',
    'proj.1.title': 'Trendyol Invoice & Mikro Portal Automation Bot',
    'proj.1.role': 'Software Developer — End-to-End Architecture & Automation',
    'proj.1.li1': 'Built an end-to-end automation platform connecting Trendyol Seller (Partner) API with the Mikro Group e-Archive Invoice Portal, managing orders through the <code>PENDING → DRAFT → APPROVED → COMPLETED</code> lifecycle with one-click batch issuing, approval, and PDF upload.',
    'proj.1.li2': 'Engineered Playwright browser automation for draft creation, approval, and official e-Archive PDF downloads on the Mikro/GİB portal, backed by bidirectional live API verification to catch already-invoiced or cancelled/returned Trendyol orders and prevent duplicate invoicing.',
    'proj.1.li3': 'Designed a live SLA warning engine tracking Turkey’s 7-day statutory invoicing deadline (VUK 231/5) alongside a dynamic no-code product/variant mapping module inside the web dashboard.',
    'proj.1.li4': 'Added a full-size e-Archive PDF preview modal with cent-level amount verification, bcrypt/JWT authentication, a 7-day TTL archive cleanup service, and per-store Telegram alerts on a FastAPI, SQLAlchemy (SQLite/PostgreSQL), TailwindCSS, and Alpine.js stack.',
    'proj.1.cta': 'View Details & Screenshots',

    'proj.2.date': '01/2026 – Present',
    'proj.2.type': 'Personal Project • Flutter Mobile App',
    'proj.2.badge': '7 Mobile Screens',
    'proj.2.title': 'İyi Ki — Modern Birthday Tracker App',
    'proj.2.role': 'Mobile App Developer',
    'proj.2.li1': 'Built an end-to-end mobile application helping users track loved ones’ special dates via a minimalist calendar interface while saving personalized gift notes and memories.',
    'proj.2.li2': 'Implemented a high-performance cross-platform architecture with Flutter SDK and integrated Google Play Games Services (Saved Games) for user authentication and cloud data sync.',
    'proj.2.li3': 'Applied “Security by Design” principles so user data remains strictly in local storage and user-controlled secure cloud spaces.',
    'proj.2.li4': 'Completed light/dark themes, custom notification sounds, promo-code-based Premium entitlements, and Local Notifications, and managed Google Play Store release workflows.',
    'proj.2.cta': 'View Details & Screenshots',

    'proj.3.date': '11/2025 – 12/2025',
    'proj.3.type': 'Venture & 3-Module Ecosystem',
    'proj.3.badge': '3 Repos • 6 Images & 2 Videos',
    'proj.3.title': 'CampusHub',
    'proj.3.role': 'Founder, Product Manager & Full-Stack Developer',
    'proj.3.li1': 'Built the CampusHub web platform enabling students to discover campus events, communities, and personal calendars via an Express.js REST API, JWT/bcrypt authentication, and interactive Explore/Hubım views.',
    'proj.3.li2': 'Engineered the Tauri v2 desktop CRM application for club leaders using React 19, TypeScript, Recharts, SQL analytics, student churn-risk prediction, KPI dashboards, and Gemini AI integration.',
    'proj.3.li3': 'Created the CampusHub Content Engine (HubAI) desktop studio powered by Google Gemini API to generate event announcements and visual assets in seconds, complete with Windows installer packaging and demo videos.',
    'proj.3.tag1': 'Product Management',
    'proj.3.tag2': 'MVP',
    'proj.3.cta': 'View Details, Screenshots & Demo Videos',

    'proj.4.date': '30/04/2025',
    'proj.4.type': 'ÜNİDES 2nd Term Project',
    'proj.4.videoBadge': 'YouTube • 4K Full Recording',
    'proj.4.videoHint': 'Click to Play ▶',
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
    'proj.4.docBadge': 'Official Document & Proof • PDF (20 Pages)',
    'proj.4.docTitle': 'Ministry of Youth & Sports — ÜNİDES Project Final Report',
    'proj.4.docMeta': '200 Participants (100 Female, 100 Male) • Mehmet Akif Ersoy Conference Hall • Stage Photos & Implementation Report',
    'proj.4.docView': 'View Report',
    'proj.4.docDownload': 'Download PDF',

    'certs.title': 'Seminars & Certificates',
    'certs.tag': '8 Records',
    'certs.1': 'C# Programming Language Complete Training Set',
    'certs.2': 'Modern Web Development Course | Beginner to Advanced',
    'certs.3': 'Linux Operating Systems in Cybersecurity',
    'certs.4': 'Introduction to Cybersecurity',
    'certs.5': 'Learning SQL Server with Applications: A to Z',
    'certs.6': 'Introduction to Firewalls',
    'certs.7': '101: HTML Certificate',
    'certs.8': '201: HTML5 & CSS Certificate',

    'contact.title': 'Let’s build together.',
    'contact.tag': 'Direct Contact',
    'contact.lead': 'For backend, mobile app, and automation projects or collaboration opportunities, copy my email address in one click or reach out via my social profiles.',
    'contact.emailLabel': 'Email address (Click to copy)',
    'contact.copyBtn': 'Copy',
    'contact.locHandle': 'Bandırma, Balıkesir',

    /* Fatura Bot Detay Sayfası */
    'fb.back': 'Back to Projects',
    'fb.eyebrow1': 'Featured Project',
    'fb.eyebrow2': '2026 – Present',
    'fb.eyebrow3': 'Fatura Noktası v1.0.2',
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
    'fb.arch.tag': 'Technical Architecture',
    'fb.arch.1.code': 'Module 01',
    'fb.arch.1.title': 'Bidirectional Live API Verification',
    'fb.arch.1.desc': 'Maintains real-time sync with Trendyol Partner API to detect already-invoiced, cancelled, or returned orders prior to execution, completely preventing duplicate invoices.',
    'fb.arch.2.code': 'Module 02',
    'fb.arch.2.title': 'Playwright e-Archive Portal Engine',
    'fb.arch.2.desc': 'Automates draft creation, tax/amount validation, approval, official PDF retrieval, and Trendyol invoice upload on the Mikro Group / GİB portal individually or in bulk.',
    'fb.arch.3.code': 'Module 03',
    'fb.arch.3.title': 'VUK 231/5 SLA & Product Mapping',
    'fb.arch.3.descHtml': 'Tracks the statutory 7-day invoicing deadline per order with live countdowns, surfaces critical orders under the <code>Urgent</code> filter, and enables zero-code product/variant mapping.',
    'fb.arch.4.code': 'Module 04',
    'fb.arch.4.title': 'Multi-Device Lock & Security',
    'fb.arch.4.descHtml': 'Uses an atomic <code>is_processing</code> lock to prevent concurrent invoicing across devices, paired with bcrypt/JWT authentication, Cloudflare Tunnel protection, 7-day TTL cleanup, and Telegram alerts.',

    'fb.gal.title': 'Screenshots & Modules',
    'fb.gal.tag': '6 Images • Detailed View',
    'fb.gal.zoom': 'Fullscreen',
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
    'fb.tech.tag': 'Tech Stack',
    'fb.nav.back': 'Back to All Projects',
    'fb.nav.contact': 'Contact About Project',

    /* CampusHub Detay Sayfası */
    'ch.back': 'Back to Projects',
    'ch.eyebrow1': 'Venture & Ecosystem',
    'ch.eyebrow2': '11/2025 – 12/2025',
    'ch.eyebrow3': '3-Module Campus Platform',
    'ch.titleHtml': 'CampusHub — Digital Campus,<br /><span class="hero__title-accent">CRM &amp; AI Content Ecosystem</span>',
    'ch.lead': 'A three-part product ecosystem combining a student web portal for discovering campus events and clubs, a Tauri/React desktop CRM for student community leaders, and a Gemini AI-powered content studio.',
    'ch.ctaGallery': 'Screenshots & Demo Videos',
    'ch.ctaRepos': 'GitHub Repositories (3 Repos)',
    'ch.spec.roleLabel': 'ROLE & SCOPE',
    'ch.spec.roleVal': 'Founder, Product Manager & Full-Stack Developer',
    'ch.spec.archLabel': 'ECOSYSTEM ARCHITECTURE',
    'ch.spec.archVal': '3 GitHub Repos: Web + CRM + Content Engine',
    'ch.spec.stackLabel': 'CORE STACK',
    'ch.spec.outLabel': 'DELIVERABLES',
    'ch.spec.outVal': '6 Web/AI Screens • 2 Desktop Apps • 2 Promo Videos',

    'ch.arch.title': 'Ecosystem Architecture & Modules',
    'ch.arch.tag': '3-Repo Architecture',
    'ch.arch.1.code': 'Repo 01',
    'ch.arch.1.title': 'CampusHub Web & REST API',
    'ch.arch.1.descHtml': 'Student-facing web portal combining HTML5, Bootstrap 5, and Vanilla JS with a Node.js/Express API (<code>/api/signup</code>, <code>/api/events</code>, <code>/api/registrations</code>, <code>/api/profile</code>), secured by JWT, bcrypt, and helmet across Explore, Communities, and Personal Hub views.',
    'ch.arch.2.code': 'Repo 02',
    'ch.arch.2.title': 'CampusHub CRM (Tauri Desktop)',
    'ch.arch.2.desc': 'Desktop management suite built with React 19, TypeScript, Recharts, and Tauri v2 for club presidents and organizers—featuring KPI dashboards, student/club tracking, SQL analytics queries, churn-risk alerts, gamification views, and Gemini AI chat/image tools.',
    'ch.arch.3.code': 'Repo 03',
    'ch.arch.3.title': 'CampusHub Content Engine (HubAI)',
    'ch.arch.3.desc': 'AI-powered content and visual design studio driven by Google Gemini API. Generates polished multi-channel event copy from a single brief alongside an embedded chat assistant, packaged as a Tauri Windows (.exe) desktop installer.',
    'ch.arch.4.code': 'Analytics 04',
    'ch.arch.4.title': 'Data-Driven Campus Strategy & EDA',
    'ch.arch.4.descHtml': 'Product strategy grounded in exploratory data analysis (EDA) and student churn modeling on <code>student_engagement.csv</code>, uniting MVP scoping, market research, and engagement optimization.',

    'ch.gal.title': 'Screenshots & Interfaces',
    'ch.gal.tag': '6 Images • Live Render',
    'ch.gal.1.mod': 'CAMPUSHUB WEB • LANDING PAGE',
    'ch.gal.1.title': 'Digital Heart of Campus — Web Landing Page',
    'ch.gal.1.desc': 'Main landing interface of the CampusHub web platform providing one-click access to Home, Explore, Communities, My Hub, notifications, and settings while guiding students directly into live campus events.',
    'ch.gal.1.t2': 'Notification Center',
    'ch.gal.1.t3': 'Quick Navigation',

    'ch.gal.2.mod': 'CAMPUSHUB WEB • EXPLORE & CALENDAR',
    'ch.gal.2.title': 'Explore Feed — Interactive Calendar & Community Stream',
    'ch.gal.2.desc': 'Three-column discovery layout: student profile with follow/points metrics on the left, an interactive monthly event calendar highlighting active dates in the center, and club discovery cards with president details on the right.',
    'ch.gal.2.t1': 'Interactive Calendar',
    'ch.gal.2.t2': 'Club Directory',
    'ch.gal.2.t3': 'Student Points System',

    'ch.gal.3.mod': 'CAMPUSHUB WEB • COMMUNITY MANAGEMENT',
    'ch.gal.3.title': 'Community Statistics & Event Management',
    'ch.gal.3.desc': 'Club operations dashboard displaying member count, total events, and upcoming event KPIs alongside All/Upcoming/Past filters, "+ New Event" creation controls, venue details, and item actions.',
    'ch.gal.3.t1': 'Community KPIs',
    'ch.gal.3.t2': 'Event CRUD',
    'ch.gal.3.t3': 'Time Filtering',

    'ch.gal.4.mod': 'CAMPUSHUB WEB • PERSONAL HUB (HUBIM)',
    'ch.gal.4.title': 'Personal Hub (Hubım) — Attendance, Feedback & Rewards',
    'ch.gal.4.desc': 'Personal student workspace organizing Attended Events, Feedback, and My Rewards tabs with paid/free filters and direct post-event feedback submission cards.',
    'ch.gal.4.t1': 'Attendance History',
    'ch.gal.4.t2': 'Feedback Loop',
    'ch.gal.4.t3': 'Rewards Tracking',

    'ch.gal.5.mod': 'CAMPUSHUB WEB • AUTHENTICATION',
    'ch.gal.5.title': 'Split-Screen Sign In & Registration Portal',
    'ch.gal.5.desc': 'Authentication flow backed by Express API JWT & bcrypt verification—pairing campus-scale value propositions on the left with university email sign-in/sign-up, Remember Me, and Google/Microsoft SSO options on the right.',
    'ch.gal.5.t2': 'University Email Auth',

    'ch.gal.6.mod': 'CONTENT ENGINE • HUBAI STUDIO',
    'ch.gal.6.title': 'CampusHub HubAI — AI Content & Visual Engine',
    'ch.gal.6.desc': 'Desktop/web AI studio built in CampusHub-Content-Engine using Google Gemini API. Organizers fill in event title, audience, date/venue, topic, and special notes to generate tailored announcements and visual assets alongside an integrated AI chat assistant.',
    'ch.gal.6.t4': 'Visual Design & ChatBot',

    'ch.vid.title': 'Promo & Demo Videos',
    'ch.vid.tag': '2 Videos • Desktop Apps',
    'ch.vid.1.mod': 'CAMPUSHUB CRM • TAURI DESKTOP APP',
    'ch.vid.1.title': 'CampusHub CRM — Student, Club & Churn Analytics Demo',
    'ch.vid.1.desc': 'Live demo video of the Tauri + React 19 desktop CRM from CampusHub-CRM-, showcasing KPI summaries, Recharts analytics, club/student detail views, churn-risk alerts, gamification, reporting, and Gemini AI chat/image assistants.',
    'ch.vid.2.mod': 'CAMPUSHUB CONTENT ENGINE • HUBAI DEMO',
    'ch.vid.2.title': 'CampusHub Content Engine — AI Content Generation Demo',
    'ch.vid.2.desc': 'Walkthrough of the HubAI desktop app from CampusHub-Content-Engine, demonstrating multi-channel announcement generation from a single event brief, visual tools, and the built-in Gemini chat assistant.',

    'ch.tech.title': 'GitHub Repositories & Tech Stack',
    'ch.tech.tag': 'Source Code',
    'ch.repo.1.desc': 'Student web portal, Explore & Hubım interfaces, Express.js REST API, JWT/bcrypt auth, and data analysis.',
    'ch.repo.2.desc': 'Tauri desktop CRM built with React 19, TypeScript, Recharts, SQL schemas, gamification, and Gemini AI.',
    'ch.repo.3.desc': 'Gemini AI content engine generating event announcements and visuals, packaged with Tauri v2.',

    /* İyi Ki Detay Sayfası */
    'ik.back': 'Back to Projects',
    'ik.eyebrow1': 'Mobile App',
    'ik.eyebrow2': '01/2026 – Present',
    'ik.eyebrow3': 'Flutter & Hive',
    'ik.titleHtml': 'İyi Ki — Modern Birthday<br /><span class="hero__title-accent">Tracker Application</span>',
    'ik.lead': 'A minimalist, fast, and offline-first mobile app built with Flutter so you can effortlessly track loved ones’ special days, remember them on time, and celebrate with personal touches.',
    'ik.ctaGallery': 'Inspect Screenshots',
    'ik.ctaRepo': 'GitHub Releases',
    'ik.spec.roleLabel': 'ROLE & SCOPE',
    'ik.spec.roleVal': 'End-to-End Mobile App Development & UI/UX',
    'ik.spec.archLabel': 'ARCHITECTURE',
    'ik.spec.archVal': 'Offline-First (Hive) • Provider • Cloud Backup',
    'ik.spec.stackLabel': 'CORE STACK',
    'ik.spec.uiLabel': 'INTERFACE & LANGUAGE',
    'ik.spec.uiVal': '7 Mobile Screens • Dark & Light Theme • TR / EN',

    'ik.feat.title': 'Key Features',
    'ik.feat.tag': '6 Core Capabilities',
    'ik.feat.1.code': 'Feature 01',
    'ik.feat.1.title': 'Minimalist & Borderless Design',
    'ik.feat.1.desc': 'A sharp, eye-friendly modern interface supporting dark (anthracite) and light (off-white) themes.',
    'ik.feat.2.code': 'Feature 02',
    'ik.feat.2.title': 'Smart Notification System',
    'ik.feat.2.desc': 'Customizable notification time, lead-day reminders, and built-in or custom notification sounds.',
    'ik.feat.3.code': 'Feature 03',
    'ik.feat.3.title': 'Personalized Experience',
    'ik.feat.3.desc': 'Per-contact color codes, categories, favorites, zodiac/age calculation, and “İyi Ki” notes.',
    'ik.feat.4.code': 'Feature 04',
    'ik.feat.4.title': 'Gift & Budget Planning',
    'ik.feat.4.desc': 'Purchased/pending checklist for gift ideas with total and remaining budget tracking.',
    'ik.feat.5.code': 'Feature 05',
    'ik.feat.5.title': 'One-Tap Celebration',
    'ik.feat.5.desc': 'Editable WhatsApp message templates automatically tailored by contact category.',
    'ik.feat.6.code': 'Feature 06',
    'ik.feat.6.title': 'Secure Backup',
    'ik.feat.6.desc': 'Offline Hive database, one-tap JSON import/export, and cloud backup support.',

    'ik.gal.title': 'Screenshots',
    'ik.gal.tag': '7 Mobile Screens • Dark & Light Theme',
    'ik.gal.1.mod': 'CALENDAR & SUMMARY • DARK THEME',
    'ik.gal.1.title': 'Smart Calendar & Daily Summary',
    'ik.gal.1.desc': 'View birthdays on the monthly calendar with per-person colors, and track this month’s total birthdays and closest celebration at a glance from the top summary strip.',
    'ik.gal.1.t1': 'Color-Coded Calendar',
    'ik.gal.1.t2': 'Monthly Summary Strip',
    'ik.gal.1.t3': 'Countdown Badge',

    'ik.gal.2.mod': 'LIST & FILTERING',
    'ik.gal.2.title': 'Fast Search & Category Filters',
    'ik.gal.2.desc': 'Find anyone in seconds using Family, Friends, Work, and Favorites filters while browsing upcoming birthdays ordered by remaining-day counters.',
    'ik.gal.2.t1': 'Instant Search',
    'ik.gal.2.t2': 'Category Tabs',
    'ik.gal.2.t3': 'Favorite Pinning',

    'ik.gal.3.mod': 'GIFT & BUDGET PLANNING',
    'ik.gal.3.title': 'Gift Checklist & Budget Tracking',
    'ik.gal.3.desc': 'Save gift ideas with budgets for each person, mark purchased items in one tap, and store personal “İyi Ki” appreciation notes.',
    'ik.gal.3.t1': 'Budget Counter',
    'ik.gal.3.t2': 'Gift Checklist',
    'ik.gal.3.t3': 'Special İyi Ki Card',

    'ik.gal.4.mod': 'ONE-TAP CELEBRATION • WHATSAPP',
    'ik.gal.4.title': 'Ready-Made Celebration Templates',
    'ik.gal.4.desc': 'Choose from templates auto-populated with name and age based on the contact’s category, edit freely, and send via WhatsApp in one tap.',
    'ik.gal.4.t1': 'Auto Name & Age',
    'ik.gal.4.t2': 'WhatsApp & SMS',
    'ik.gal.4.t3': 'Editable Template',

    'ik.gal.5.mod': 'QUICK ENTRY & ZODIAC/AGE',
    'ik.gal.5.title': 'Simple & Fast Entry Experience',
    'ik.gal.5.desc': 'Add a new birthday in seconds with an auto-calculating age and zodiac date picker, person color, photo, budgeted gift ideas, and custom reminders.',
    'ik.gal.5.t1': 'Auto Age & Zodiac',
    'ik.gal.5.t2': 'Contact Theme Color',
    'ik.gal.5.t3': 'Photo & Category',

    'ik.gal.6.mod': 'SETTINGS & BACKUP',
    'ik.gal.6.title': 'Full-Control Settings',
    'ik.gal.6.desc': 'Manage notification time, reminder lead days, notification sound, theme mode (Dark/Light), app language (TR/EN), and JSON backups from a single screen.',
    'ik.gal.6.t1': 'Time & Sound Alerts',
    'ik.gal.6.t2': 'JSON Import/Export',
    'ik.gal.6.t3': 'TR / EN & Theme',

    'ik.gal.7.mod': 'LIGHT THEME • DAYLIGHT CLARITY',
    'ik.gal.7.title': 'Eye-Friendly Light Theme',
    'ik.gal.7.desc': 'Alongside the dark anthracite mode, the Light Theme delivers comfortable daylight legibility with warm off-white surfaces and matte sage-green accents.',
    'ik.gal.7.t1': 'Off-White Surfaces',
    'ik.gal.7.t2': 'Sage-Green Accents',
    'ik.gal.7.t3': 'Dual-Theme Architecture',

    'ik.tech.title': 'Technologies Used',
    'ik.tech.tag': 'Tech Stack',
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
      const titleMap = {
        home: 'meta.title.home',
        'fatura-bot': 'meta.title.faturaBot',
        campushub: 'meta.title.campushub',
        'iyi-ki': 'meta.title.iyiKi',
      };
      const titleKey = titleMap[page] || 'meta.title.home';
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
