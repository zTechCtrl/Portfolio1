/* ============================================================
   ZTECH ⚡(3.0) — Site content config. Edit everything here.
   ============================================================ */
const PORTFOLIO = {

  site: {
    name: "zTech ⚡(3.0)",
    shortName: "zTech",
    founder: "Ochieng Anthony",
    founderRole: "Founder & Lead Engineer",
    tagline: "Creative Media · Web Engineering · IT Solutions",
    email: "ztechsolutions02@gmail.com",
    personalEmail: "omondianthony02@gmail.com",
    phone: "+254 746 510 652",
    phone2: "+254 710 705 376",
    whatsapp: "254746510652",
    whatsapp2: "254710705376",
    location: "Nairobi, Kenya",
    availability: "Accepting New Projects & Long-Term Partnerships",
    responseTime: "We typically respond within 24 hours.",
    hours: "Mon–Fri 8:00–17:00 EAT · Sat by appointment",
    portfolioUrl: "https://anthony-portweb.netlify.app/",
    social: {
      github: "https://github.com/zTechCtrl",
      linkedin: "https://linkedin.com/company/ztechctrl",
      twitter: "https://x.com/zTechCtrl",
      dribbble: "https://dribbble.com/zTechCtrl",
      behance: "https://behance.net/zTechCtrl"
    }
  },

  pages: [
    { id: "home",      label: "Home",      url: "index.html" },
    { id: "about",     label: "About",     url: "about.html" },
    { id: "services",  label: "Services",  url: "services.html" },
    { id: "skills",    label: "Skills",    url: "skills.html" },
    { id: "projects",  label: "Projects",  url: "projects.html" },
    { id: "experience",label: "Experience",url: "experience.html" },
    { id: "insights",  label: "Insights",  url: "insights.html" },
    { id: "contact",   label: "Contact",   url: "contact.html" }
  ],

  hero: {
    headline: "We build digital products that businesses trust",
    roles: ["Creative Design & Branding", "Video Production", "Web Engineering", "IT & Technical Support"],
    summary: "zTech ⚡(3.0) is a Nairobi-based creative technology company founded by Ochieng Anthony. We combine engineering rigor with visual craft — delivering web applications, brand identities, video content, and IT infrastructure for businesses that demand quality and reliability.",
    ctaPrimary: { label: "Explore Our Services", url: "services.html" },
    ctaSecondary: { label: "View Our Work", url: "projects.html" }
  },

  pillars: [
    {
      icon: "code", title: "Web & Software Engineering",
      desc: "Full-stack web applications, management systems, and databases built with PHP, Laravel, Python, JavaScript and MySQL.",
      link: "services.html", linkLabel: "Our engineering services"
    },
    {
      icon: "palette", title: "Creative Media & Branding",
      desc: "Brand identity, print & digital graphic design, magazine layouts, posters, flyers — and video production for web and social.",
      link: "services.html", linkLabel: "Our creative services"
    },
    {
      icon: "shield", title: "IT & Technical Support",
      desc: "System installation, networking, printer setup, preventive maintenance and telecom equipment support for teams and offices.",
      link: "services.html", linkLabel: "Our IT services"
    },
    {
      icon: "award", title: "Digital Presence",
      desc: "Portfolio websites and digital publishing that make your brand look established, credible and easy to find.",
      link: "projects.html", linkLabel: "See our work"
    }
  ],

  about: {
    eyebrow: "About zTech ⚡(3.0)",
    title: "Where engineering meets creative media",
    bio: [
      "zTech ⚡(3.0) was founded by Ochieng Anthony in Nairobi, Kenya, on a simple conviction: businesses deserve technology partners who can both engineer reliable systems and craft beautiful, compelling media. Too often these disciplines live in separate agencies — we built zTech to close that gap.",
      "On the engineering side, we design and build full-stack web applications and management systems using PHP, Laravel, Python, JavaScript and MySQL — from e-commerce stores to rental management platforms. We care about clean data models, secure authentication, and interfaces that staff actually enjoy using.",
      "On the creative side, our design and video practice covers brand identity, print and digital graphics, magazine layouts, and social-first video content — the material that makes a business look established before a client ever reads a word.",
      "We are also exploring applied machine learning and maintain a growing interest in how AI can accelerate both our engineering and media workflows — while keeping our foundations in dependable, well-tested systems.",
      "Alongside project work, our IT practice keeps client offices running: system installation, structured cabling and networking, printer and telecom equipment setup, preventive maintenance, and inventory of IT & telecom assets."
    ],
    founder: {
      name: "Ochieng Anthony",
      role: "Founder & Lead Engineer",
      initials: "OA",
      color: "#00d4ff",
      quote: "I started zTech because I kept seeing businesses choose between a developer who couldn't design and a designer who couldn't code. Clients shouldn't have to make that trade-off.",
      highlights: [
        "Founded zTech ⚡(3.0) in Nairobi, blending software engineering with creative media",
        "Hands-on experience across the full delivery lifecycle: discovery, design, build, QA, launch, handover",
        "Portfolio: https://anthony-portweb.netlify.app/"
      ]
    },
    metrics: [
      { value: 5, suffix: "+", label: "Years in Business" },
      { value: 35, suffix: "+", label: "Projects Delivered" },
      { value: 21, suffix: "", label: "Technologies We Use" },
      { value: 95, suffix: "%", label: "Client Satisfaction" }
    ],
    details: [
      { icon: "map-pin", label: "Headquarters", value: "Nairobi, Kenya" },
      { icon: "graduation-cap", label: "Focus Areas", value: "Web Engineering · Creative Media · IT Support" },
      { icon: "languages", label: "Sectors Served", value: "Retail · Events · Corporate · SMEs" },
      { icon: "clock", label: "Availability", value: "Accepting New Projects" },
      { icon: "mail", label: "Email", value: "ztechsolutions02@gmail.com", copyable: true },
      { icon: "globe", label: "Founder Portfolio", value: "anthony-portweb.netlify.app", href: "https://anthony-portweb.netlify.app/" }
    ],
    values: [
      { icon: "puzzle", title: "Problem Solving", desc: "We break complex business challenges into elegant, testable solutions." },
      { icon: "users", title: "Collaboration", desc: "We treat every engagement as a partnership, not a transaction." },
      { icon: "refresh", title: "Reliable Delivery", desc: "Clear scopes, honest timelines, and proactive communication." },
      { icon: "message", title: "Plain Communication", desc: "We translate technical complexity into language stakeholders understand." }
    ]
  },

  skills: {
    filters: ["All", "Web & Programming", "Creative & Video", "IT & Infrastructure"],
    groups: {
      "Web & Programming": {
        desc: "Engineering foundations for modern web systems — from handcrafted HTML/CSS to Laravel frameworks and data-driven applications.",
        items: [
          { name: "HTML5", level: 95, icon: "monitor", note: "Semantic markup, accessibility, SEO-ready structure" },
          { name: "CSS3", level: 92, icon: "palette", note: "Responsive layouts, animations, design systems" },
          { name: "JavaScript", level: 88, icon: "code", note: "DOM manipulation, fetch APIs, interactive UI" },
          { name: "PHP", level: 88, icon: "server", note: "Server-side scripting, MVC patterns, APIs" },
          { name: "Laravel", level: 85, icon: "server", note: "Eloquent ORM, auth, migrations, Blade views" },
          { name: "Python", level: 82, icon: "cpu", note: "Scripting, automation, data processing" },
          { name: "MySQL", level: 86, icon: "database", note: "Schema design, queries, indexing, backups" },
          { name: "ML Foundations", level: 60, icon: "sparkles", note: "Exploring applied machine learning & AI workflows" }
        ]
      },
      "Creative & Video": {
        desc: "A full creative media practice — brand graphics, print layouts, and video content produced to broadcast standard.",
        items: [
          { name: "Graphic Design", level: 95, icon: "palette", note: "Posters, flyers, covers, banners & campaign visuals" },
          { name: "Brand Identity", level: 90, icon: "award", note: "Logos, guidelines, visual systems & brand kits" },
          { name: "Magazine Layout", level: 88, icon: "layout", note: "Multi-page editorial design & print layouts" },
          { name: "Video Production", level: 88, icon: "zap", note: "Scripting, shooting, editing & delivery" },
          { name: "Social Media Content", level: 92, icon: "share", note: "Platform-native posts, stories & ad creatives" },
          { name: "Adobe Photoshop", level: 94, icon: "palette", note: "Photo editing, composites, retouching" },
          { name: "Adobe Illustrator", level: 90, icon: "pen-tool", note: "Vector logos, illustrations, print-ready art" },
          { name: "Adobe InDesign", level: 88, icon: "layout", note: "Print & digital publications, magazines" },
          { name: "Adobe Premiere Pro", level: 88, icon: "zap", note: "Professional timeline editing & multicam" },
          { name: "DaVinci Resolve", level: 85, icon: "zap", note: "Color grading, VFX, audio post" },
          { name: "CapCut", level: 92, icon: "sparkles", note: "Fast social-first editing & captions" },
          { name: "Canva / PosterMyWall", level: 93, icon: "palette", note: "Rapid design production at scale" }
        ]
      },
      "IT & Infrastructure": {
        desc: "Hands-on IT operations — from fresh installs to preventive maintenance, keeping business technology running.",
        items: [
          { name: "System Installation", level: 95, icon: "monitor", note: "OS installs, drivers, software deployment" },
          { name: "Windows Setup", level: 93, icon: "monitor", note: "Windows installation, updates & configuration" },
          { name: "Data Networking", level: 90, icon: "share", note: "LAN/WAN setup, structured cabling, Wi-Fi" },
          { name: "Telecom Equipment", level: 88, icon: "phone", note: "PBX, VoIP, routers & signal systems" },
          { name: "Printer Setup", level: 92, icon: "terminal", note: "Install, network & troubleshoot printers" },
          { name: "PC/Laptop Formatting", level: 94, icon: "cpu", note: "Secure wipe, OS reinstall, data migration" },
          { name: "Preventive Maintenance", level: 93, icon: "shield", note: "Scheduled checks, updates, hardware health" },
          { name: "IT Asset Inventory", level: 85, icon: "database", note: "Equipment registers, licenses & lifecycle tracking" }
        ]
      }
    }
  },

  services: {
    process: [
      { step: "01", title: "Discovery & Scope", desc: "We learn your goals, audience and constraints, then agree a clear scope, timeline and budget." },
      { step: "02", title: "Design & Architecture", desc: "Wireframes, system design or creative direction — the blueprint before we build." },
      { step: "03", title: "Build & QA", desc: "We develop, test and refine with you at each milestone until it meets the brief." },
      { step: "04", title: "Launch & Handover", desc: "Deployment, documentation and knowledge transfer — plus ongoing support options." }
    ],
    items: [
      {
        icon: "code", title: "Web Applications & Management Systems",
        desc: "Custom full-stack systems for operations, sales and administration — from e-commerce stores to rental and inventory management.",
        scope: ["Requirements analysis & system design", "Laravel/PHP/MySQL/JavaScript development", "Admin dashboards & reporting", "Hosting, deployment & handover docs"],
        audience: "SMEs, retailers, property managers, service businesses",
        cta: "Request Quote"
      },
      {
        icon: "palette", title: "Brand Identity, Print & Digital Design",
        desc: "Complete visual identities and marketing collateral — logos, posters, flyers, covers, magazine layouts and social graphics.",
        scope: ["Logo & brand guidelines", "Print-ready posters, flyers & covers", "Magazine & publication layouts", "Social media design systems"],
        audience: "Startups, event organizers, publishers, corporate teams",
        cta: "Request Quote"
      },
      {
        icon: "zap", title: "Video Production & Content Management",
        desc: "End-to-end video for events, products and brands — plus ongoing social media content management.",
        scope: ["Event & corporate videography", "Editing, motion graphics & color grading", "Short-form social video series", "Content calendars & channel management"],
        audience: "Events companies, corporates, brands, creators",
        cta: "Request Quote"
      },
      {
        icon: "shield", title: "IT Support, Setup & Maintenance",
        desc: "Reliable technical operations for offices and teams — installation, networking, printers, telecom and preventive care.",
        scope: ["Workstation & server setup", "Networking & structured cabling", "Printer/telecom installation", "Preventive maintenance contracts"],
        audience: "Offices, schools, NGOs, growing SMEs",
        cta: "Request Quote"
      },
      {
        icon: "monitor", title: "Portfolio & Business Websites",
        desc: "Fast, credible websites that present your work and services professionally — engineered to be found.",
        scope: ["Responsive business websites", "Portfolio/showcase sites", "CMS integration & SEO basics", "Domain, hosting & handover"],
        audience: "Professionals, freelancers, small businesses",
        cta: "Request Quote"
      },
      {
        icon: "share", title: "Social Media & Digital Publishing",
        desc: "Consistent, on-brand content across platforms — design, captions, scheduling and performance review.",
        scope: ["Content strategy & calendar", "Graphic & video asset production", "Posting & community engagement", "Monthly analytics reporting"],
        audience: "Brands, venues, professionals, NGOs",
        cta: "Request Quote"
      }
    ]
  },

  projects: {
    filters: ["All", "Web Systems", "Creative & Design", "Web Portfolios"],
    items: [
      {
        title: "E-Commerce Website",
        desc: "A responsive online store with customizable product catalogs and structured product presentation for retail clients.",
        category: "Web Systems",
        tech: ["Laravel", "MySQL", "JavaScript", "HTML/CSS"],
        live: "#",
        color: "#00d4ff",
        caseStudy: {
          problem: "A retail client needed a professional online storefront to sell products beyond their physical location, with a catalog easy for non-technical staff to manage.",
          architecture: "Laravel MVC application with MySQL for products, orders and customers; Blade templates for storefront and admin panel; vanilla JS for cart interactions.",
          features: ["Product catalog with categories & search", "Admin panel for inventory & orders", "Shopping cart & checkout flow", "Mobile-responsive design", "Order status notifications"],
          challenges: "Keeping the admin experience simple for non-technical staff while supporting real e-commerce workflows required careful UX iteration.",
          outcome: "Client now sells online alongside their physical store, with staff managing products independently."
        }
      },
      {
        title: "Rental Management System",
        desc: "A full-stack system for managing rental clients, units and payments with a clean, straightforward interface.",
        category: "Web Systems",
        tech: ["PHP", "MySQL", "HTML/CSS", "JavaScript"],
        live: "#",
        color: "#00ff88",
        caseStudy: {
          problem: "A property manager tracked rentals and payments across spreadsheets and notebooks — prone to errors, disputes and lost records.",
          architecture: "Custom PHP + MySQL application with role-based access, relational schema for units/tenants/payments, and a dashboard-first UI.",
          features: ["Tenant & unit registry", "Rent payment tracking & receipts", "Occupancy & vacancy reports", "Search & filtering across records"],
          challenges: "Modeling flexible payment schedules (monthly, quarterly, yearly) without over-complicating the schema.",
          outcome: "The client eliminated spreadsheet errors and can now produce occupancy reports in seconds."
        }
      },
      {
        title: "Creative Design Portfolio",
        desc: "Event posters, flyers, magazine covers and brand-aligned social visuals for clients across Nairobi.",
        category: "Creative & Design",
        tech: ["Adobe Photoshop", "Illustrator", "InDesign", "Canva"],
        live: "#",
        color: "#ff40d4",
        caseStudy: {
          problem: "Clients launching events and publications needed print-ready and social-ready visuals fast, with consistent brand quality.",
          architecture: "A repeatable design workflow: brand discovery → concept sketches → vector/digital production → print & social export packs.",
          features: ["Event posters & flyers", "Magazine covers & layouts", "Social media visual kits", "Print-ready files with bleed & CMYK"],
          challenges: "Delivering print-perfect files (bleed, DPI, CMYK) alongside screen-optimized social assets from one design.",
          outcome: "A growing client roster now orders design packs quarterly; turnaround is consistently under 5 working days."
        }
      },
      {
        title: "Portfolio Websites",
        desc: "Personal web showcases highlighting UX and visual craft — including our founder's own portfolio.",
        category: "Web Portfolios",
        tech: ["HTML/CSS", "JavaScript", "Netlify"],
        live: "https://anthony-portweb.netlify.app/",
        color: "#8b5cf6",
        caseStudy: {
          problem: "Professionals and creatives needed portfolio sites that look as good as their work — fast, elegant, and easy to update.",
          architecture: "Handcrafted static sites with semantic HTML, modern CSS and subtle JS interactions, deployed on Netlify for free global hosting.",
          features: ["Responsive, fast-loading pages", "Project showcase layouts", "Contact & socials integration", "Custom domain support"],
          challenges: "Balancing visual flair with sub-second load times — solved with lightweight code and optimized assets.",
          outcome: "Live example: anthony-portweb.netlify.app — a founder portfolio that doubles as our design calling card."
        }
      }
    ]
  },

  experience: {
    work: [
      {
        role: "Founder & Lead Engineer",
        org: "zTech ⚡(3.0)",
        period: "2020 — Present",
        location: "Nairobi, Kenya",
        points: [
          "Built and lead a creative-technology practice spanning web engineering, design and IT services",
          "Delivered 35+ client projects across retail, events, corporate and SME sectors",
          "Own the full delivery lifecycle: discovery, scoping, design, build, QA, launch & support",
          "Established long-term maintenance relationships with recurring IT & content clients"
        ]
      },
      {
        role: "IT & Technical Support Specialist",
        org: "Independent Practice",
        period: "2018 — 2020",
        location: "Nairobi, Kenya",
        points: [
          "Provided system installation, networking and printer/telecom setup for offices and schools",
          "Built a client base that later became zTech's first engineering and design customers",
          "Developed the hands-on infrastructure expertise that now anchors our IT practice"
        ]
      }
    ],
    education: [
      {
        role: "Founder Background",
        org: "Self-Directed Engineering & Design Practice",
        period: "2016 — Present",
        location: "Nairobi, Kenya",
        points: [
          "Formal foundation in computer science supplemented by continuous self-study",
          "Hands-on delivery across PHP/Laravel, JavaScript, Python and the Adobe creative suite",
          "Active interest in applied machine learning and AI-assisted development workflows"
        ]
      }
    ],
    certs: [
      {
        role: "Founder Portfolio",
        org: "Personal Showcase",
        period: "Live",
        location: "Online",
        points: ["https://anthony-portweb.netlify.app/ — a curated selection of engineering and design work"]
      },
      {
        role: "Client References",
        org: "zTech ⚡(3.0) Clients",
        period: "Ongoing",
        location: "Nairobi & Remote",
        points: ["Repeat engagements and referrals across retail, events and corporate sectors"]
      },
      {
        role: "Community & Mentorship",
        org: "Nairobi Tech Community",
        period: "Ongoing",
        location: "Nairobi, Kenya",
        points: ["Shares knowledge with early-career developers and designers in Nairobi's tech scene"]
      }
    ]
  },

  testimonials: [
    {
      quote: "zTech built our online store and brand identity in one engagement. One team handled both — no brief had to be explained twice. Sales are up and the brand finally looks the part.",
      name: "Sarah Kim",
      role: "Owner",
      org: "Nairobi Retail Co.",
      rating: 5, initials: "SK", color: "#00d4ff"
    },
    {
      quote: "They manage our social media and produce our event videos. Professional, reliable, and the content actually performs — our last product launch video passed 20K views.",
      name: "Marcus Chen",
      role: "Marketing Lead",
      org: "Savanna Events",
      rating: 5, initials: "MC", color: "#ff40d4"
    },
    {
      quote: "Our office network and printers kept failing. zTech set everything up properly and now does monthly maintenance — zero downtime in 8 months. Worth every shilling.",
      name: "Elena Rodriguez",
      role: "Office Administrator",
      org: "Westlands Logistics",
      rating: 5, initials: "ER", color: "#00ff88"
    },
    {
      quote: "The rental management system replaced three spreadsheets and a lot of arguments. Clean, simple, and our staff actually use it without training.",
      name: "David Okafor",
      role: "Property Manager",
      org: "Kilimani Estates",
      rating: 5, initials: "DO", color: "#8b5cf6"
    }
  ],

  insights: {
    posts: [
      {
        title: "Why Nairobi Businesses Need Both a Developer and a Designer",
        excerpt: "The false economy of splitting engineering and creative work across agencies — and how integrated delivery saves time and money.",
        category: "Strategy",
        date: "Nov 18, 2025", readTime: "6 min read",
        content: [
          "Most Nairobi SMEs we meet have the same story: they hired a developer for the website and a separate designer for the brand — and spent weeks reconciling the two.",
          "Integrated delivery fixes this. When engineering and design sit in the same team, handoffs disappear. The developer understands why a layout constraint exists; the designer understands what's cheap or expensive to build.",
          "The result isn't just faster delivery — it's coherence. Your brand, your website and your videos all speak with one voice because they were made by one team.",
          "At zTech, that's the model: creative media and technical engineering under one roof, so your project never loses context between disciplines."
        ]
      },
      {
        title: "Choosing the Right Stack for a Kenyan Business Website",
        excerpt: "PHP and Laravel still power most of the web for good reasons — performance, hosting availability, and maintainability for local teams.",
        category: "Engineering",
        date: "Oct 30, 2025", readTime: "7 min read",
        content: [
          "Framework trends come and go, but for Kenyan SMEs the practical questions are: what hosts easily, what local developers can maintain, and what won't surprise you with costs.",
          "That's why we default to PHP + Laravel + MySQL for management systems and e-commerce. Hosting is everywhere and affordable, the framework is battle-tested, and any competent PHP developer can pick it up.",
          "JavaScript handles the interactive layer; Python covers scripting and automation needs. We avoid exotic stacks that create vendor lock-in or hiring risk for our clients.",
          "The stack serves the business — not the other way around."
        ]
      },
      {
        title: "Preventive IT Maintenance: The Cheapest Insurance for Your Office",
        excerpt: "Why scheduled maintenance beats emergency repairs — and what a sensible monthly routine looks like for a typical Nairobi office.",
        category: "IT Support",
        date: "Sep 22, 2025", readTime: "5 min read",
        content: [
          "The most expensive IT call is the one you didn't schedule. Dust-clogged machines, failing capacitors and unpatched systems fail at the worst possible moment — usually before a deadline.",
          "A sensible preventive routine is simple: monthly physical cleaning, OS and driver updates, disk health checks, backup verification, and a quarterly review of licenses and warranties.",
          "For offices of 10–50 workstations this takes a few hours a month and prevents the failures that cost days of productivity.",
          "zTech offers maintenance contracts built around exactly this — predictable, scheduled, and documented."
        ]
      }
    ]
  },

  contact: {
    formServices: ["Web Application / Management System", "E-commerce Website", "Brand Identity & Graphic Design", "Video Production / Social Content", "Portfolio / Business Website", "IT Support / Setup / Maintenance", "Other / Not Sure"],
    budgets: ["Under KES 20,000", "KES 20,000 – 75,000", "KES 75,000 – 250,000", "KES 250,000+", "Retainer / Ongoing", "Just exploring"],
    channels: [
      { icon: "mail", label: "Company Email", value: "ztechsolutions02@gmail.com", href: "mailto:ztechsolutions02@gmail.com", copyable: true },
      { icon: "mail", label: "Founder Email", value: "omondianthony02@gmail.com", href: "mailto:omondianthony02@gmail.com", copyable: true },
      { icon: "phone", label: "Phone", value: "+254 746 510 652", href: "tel:+254746510652" },
      { icon: "whatsapp", label: "WhatsApp", value: "+254 710 705 376", href: "https://wa.me/254710705376" },
      { icon: "map-pin", label: "Location", value: "Nairobi, Kenya" },
      { icon: "clock", label: "Business Hours", value: "Mon–Fri 8:00–17:00 EAT" },
      { icon: "globe", label: "Founder Portfolio", value: "anthony-portweb.netlify.app", href: "https://anthony-portweb.netlify.app/" }
    ]
  }
};

Object.freeze(PORTFOLIO);
