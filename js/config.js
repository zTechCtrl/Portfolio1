/* ============================================================
   ZTECH ⚡(3.0) — Site content config. Edit everything here.
   ============================================================ */
const PORTFOLIO = {

  site: {
    name: "zTech ⚡(3.0)",
    shortName: "zTech",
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
    { id: "projects",  label: "Projects",  url: "projects.html" },
    { id: "insights",  label: "Insights",  url: "insights.html" },
    { id: "contact",   label: "Contact",   url: "contact.html" }
  ],

  hero: {
    headline: "We build digital products that businesses trust",
    roles: ["Creative Design & Branding", "Video Production", "Web Engineering", "IT & Technical Support"],
    summary: "zTech ⚡(3.0) is a Nairobi-based creative technology company. We combine engineering rigor with visual craft — delivering web applications, brand identities, video content, and IT infrastructure for businesses that demand quality and reliability.",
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
      "zTech ⚡(3.0) was founded in Nairobi, Kenya, on a simple conviction: businesses deserve technology partners who can both engineer reliable systems and craft beautiful, compelling media. Too often these disciplines live in separate agencies — we built zTech to close that gap.",
      "On the engineering side, we design and build full-stack web applications and management systems using PHP, Laravel, Python, JavaScript and MySQL — from e-commerce stores to rental management platforms. We care about clean data models, secure authentication, and interfaces that staff actually enjoy using.",
      "On the creative side, our design and video practice covers brand identity, print and digital graphics, magazine layouts, and social-first video content — the material that makes a business look established before a client ever reads a word.",
      "We are also exploring applied machine learning and maintain a growing interest in how AI can accelerate both our engineering and media workflows — while keeping our foundations in dependable, well-tested systems.",
      "Alongside project work, our IT practice keeps client offices running: system installation, structured cabling and networking, printer and telecom equipment setup, preventive maintenance, and inventory of IT & telecom assets."
    ],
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
      { icon: "globe", label: "Portfolio", value: "anthony-portweb.netlify.app", href: "https://anthony-portweb.netlify.app/" }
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
      { step: "01", title: "Consultation", desc: "We listen. You describe your goals, audience and constraints; we ask the questions that matter." },
      { step: "02", title: "Planning & Proposal", desc: "You receive a clear scope of work, timeline, deliverables and a fixed quote — in writing." },
      { step: "03", title: "Design & Architecture", desc: "Wireframes, system design or creative direction — the blueprint we both agree on before building." },
      { step: "04", title: "Development & QA", desc: "We build in milestones, test rigorously, and show you progress at every stage." },
      { step: "05", title: "Delivery & Launch", desc: "Deployment, documentation and handover — your systems, your accounts, your data." },
      { step: "06", title: "Ongoing Support", desc: "Optional retainer for updates, maintenance, content and improvements after launch." }
    ],
    items: [
      {
        icon: "code", title: "Web Development",
        desc: "Business websites, portfolio sites, e-commerce platforms, web applications and custom management systems — built to be fast, secure and easy to run.",
        problem: "Most SMEs lose customers to slow, outdated or missing websites — and managing sales through WhatsApp and notebooks doesn't scale.",
        benefits: ["A credible 24/7 storefront for your business", "Automated order, booking or record management", "Mobile-first design that works on any device", "You own the code, the data and the domain"],
        scope: ["Requirements analysis & system design", "Laravel/PHP/Python/JavaScript/MySQL development", "Admin dashboards, reports & user roles", "Hosting setup, deployment & handover documentation"],
        audience: "SMEs, retailers, property managers, service businesses",
        cta: "Discuss This Service"
      },
      {
        icon: "pen-tool", title: "UI/UX Design",
        desc: "Interfaces people actually enjoy using — wireframing, prototyping and experience optimization for web apps and digital products.",
        problem: "Beautiful software that users can't figure out is wasted budget. Poor UX drives support calls, abandoned carts and frustrated staff.",
        benefits: ["Fewer user errors and support tickets", "Higher conversion on forms, checkouts and signups", "Faster staff onboarding for internal tools", "Designs validated before expensive development begins"],
        scope: ["User research & journey mapping", "Wireframes & interactive prototypes", "Design systems & component libraries", "Usability review of existing products"],
        audience: "Startups, product teams, businesses modernizing internal tools",
        cta: "Discuss This Service"
      },
      {
        icon: "palette", title: "Graphic Design & Branding",
        desc: "Complete visual identities and marketing collateral — logos, brand guidelines, posters, banners, business cards and print materials.",
        problem: "Inconsistent or amateur visuals quietly erode trust. Clients judge credibility in the first three seconds.",
        benefits: ["A recognizable brand across every touchpoint", "Print-ready files that actually print correctly", "Reusable templates that save design costs later", "Professional presence at events, online and in print"],
        scope: ["Logo design & brand guidelines", "Posters, flyers, banners & covers", "Business cards & stationery", "Magazine & publication layouts"],
        audience: "Startups, event organizers, corporates, publishers",
        cta: "Discuss This Service"
      },
      {
        icon: "share", title: "Digital Marketing & Social Media",
        desc: "Social media management, content creation and digital brand promotion that keeps your business visible and engaged with customers.",
        problem: "Posting occasionally isn't a strategy. Inconsistent presence means competitors own the conversation around your brand.",
        benefits: ["Consistent, on-brand posting without your time", "Content designed for each platform's format", "Monthly reporting on what actually works", "More inbound inquiries from organic reach"],
        scope: ["Content strategy & monthly calendar", "Graphic & short-video asset production", "Posting, scheduling & community replies", "Monthly analytics & recommendations"],
        audience: "Retailers, restaurants, venues, professionals, NGOs",
        cta: "Discuss This Service"
      },
      {
        icon: "zap", title: "Video Production & Editing",
        desc: "Promotional videos, event coverage and multimedia content — from scripting and filming to broadcast-quality editing.",
        problem: "Static posts get scrolled past. Video is what stops thumbs — but most businesses can't produce it in-house.",
        benefits: ["Professional videos that elevate your brand", "Event coverage you'll actually want to rewatch", "Short-form clips built for TikTok, Reels and Shorts", "One shoot repurposed into a month of content"],
        scope: ["Scripting, storyboarding & shot lists", "On-location filming & direction", "Editing, motion graphics & color grading", "Platform-optimized exports & captions"],
        audience: "Events companies, corporates, brands, churches, creators",
        cta: "Discuss This Service"
      },
      {
        icon: "sparkles", title: "AI & Intelligent Solutions",
        desc: "Machine learning applications, workflow automation and intelligent systems that remove repetitive work and unlock new capabilities.",
        problem: "Teams spend hours on repetitive tasks — data entry, report generation, document sorting — that software could handle perfectly.",
        benefits: ["Hours of manual work automated weekly", "Faster, more consistent decisions", "Competitive features competitors can't copy quickly", "Scalable systems that grow with your data"],
        scope: ["Process audit & automation opportunities", "Custom ML models & integrations", "Document/data processing pipelines", "Intelligent chatbots & recommendation systems"],
        audience: "Data-heavy businesses, growing SMEs, enterprises exploring AI",
        cta: "Discuss This Service"
      }
    ]
  },

  projects: {
    filters: ["All", "Web Development", "E-commerce", "Graphic Design", "Video & Media", "Digital Solutions"],
    items: [
      {
        title: "E-Commerce Website",
        desc: "A responsive online store with customizable product catalogs and structured product presentation for retail clients.",
        category: "E-commerce",
        img: "assets/proj-ecommerce.svg",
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
        category: "Web Development",
        img: "assets/proj-rental.svg",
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
        category: "Graphic Design",
        img: "assets/proj-design.svg",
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
        desc: "Personal web showcases highlighting UX and visual craft — including a live portfolio built by our team.",
        category: "Digital Solutions",
        img: "assets/proj-portfolio.svg",
        tech: ["HTML/CSS", "JavaScript", "Netlify"],
        live: "https://anthony-portweb.netlify.app/",
        color: "#8b5cf6",
        caseStudy: {
          problem: "Professionals and creatives needed portfolio sites that look as good as their work — fast, elegant, and easy to update.",
          architecture: "Handcrafted static sites with semantic HTML, modern CSS and subtle JS interactions, deployed on Netlify for free global hosting.",
          features: ["Responsive, fast-loading pages", "Project showcase layouts", "Contact & socials integration", "Custom domain support"],
          challenges: "Balancing visual flair with sub-second load times — solved with lightweight code and optimized assets.",
          outcome: "Live example: anthony-portweb.netlify.app — a portfolio that doubles as our design calling card."
        }
      },
      {
        title: "Corporate Event Video Production",
        desc: "Full video production for corporate events — filming, editing, motion graphics and final delivery for online and on-site use.",
        category: "Video & Media",
        img: "assets/proj-video.svg",
        tech: ["Adobe Premiere Pro", "DaVinci Resolve", "CapCut"],
        live: "#",
        color: "#ff40d4",
        caseStudy: {
          problem: "Companies hosting conferences, product launches and AGMs needed professional video coverage — highlight reels, speaker sessions and social clips — without hiring an in-house video team.",
          architecture: "A repeatable production pipeline: pre-event planning & shot lists → multi-camera filming → post-production editing, color grading and sound mixing → platform-specific exports.",
          features: ["Multi-camera event coverage", "Highlight reels & speaker sessions", "Motion graphics & branded intros", "Social-ready vertical cuts for TikTok/Reels", "Same-day edit options for fast turnaround"],
          challenges: "Shooting usable footage in challenging venues (poor lighting, ambient noise, unpredictable timing) required experienced on-site direction and redundant capture.",
          outcome: "Clients receive broadcast-quality event videos plus a library of social clips — one shoot powers weeks of content."
        }
      },
      {
        title: "Demo: Restaurant Booking System",
        desc: "[Demo project] A table-booking web app concept — reservation calendar, menu showcase and customer management dashboard.",
        category: "Web Development",
        img: "assets/proj-rental.svg",
        tech: ["Laravel", "MySQL", "JavaScript"],
        live: "#",
        color: "#00d4ff",
        demo: true,
        caseStudy: {
          problem: "Demo project — illustrates how a restaurant could take bookings online instead of by phone, cutting no-shows and staff workload.",
          architecture: "Laravel backend with reservation slots, a public booking page and an admin dashboard for table management.",
          features: ["Online table booking with time slots", "Admin calendar & reservation management", "Automatic confirmation messages"],
          challenges: "Demo — slot-conflict logic and reminder notifications are the interesting engineering problems.",
          outcome: "Demo project — shown to demonstrate capability; contact us to discuss a real build."
        }
      },
      {
        title: "Demo: AI Document Sorter",
        desc: "[Demo project] Concept for an intelligent document-processing tool that auto-categorizes invoices and receipts using machine learning.",
        category: "Digital Solutions",
        img: "assets/proj-ecommerce.svg",
        tech: ["Python", "ML", "Automation"],
        live: "#",
        color: "#ff40d4",
        demo: true,
        caseStudy: {
          problem: "Demo project — many offices manually sort invoices, receipts and contracts; an ML classifier could automate the triage.",
          architecture: "Python pipeline: document ingestion → text extraction → trained classifier → filing/notification.",
          features: ["Automatic document classification", "Bulk folder processing", "Confidence scoring & human review queue"],
          challenges: "Demo — real accuracy depends on document variety; an active learning loop keeps improving over time.",
          outcome: "Demo project — contact us to scope an AI automation engagement."
        }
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
      { icon: "mail", label: "Direct Email", value: "omondianthony02@gmail.com", href: "mailto:omondianthony02@gmail.com", copyable: true },
      { icon: "phone", label: "Phone", value: "+254 746 510 652", href: "tel:+254746510652" },
      { icon: "whatsapp", label: "WhatsApp", value: "+254 710 705 376", href: "https://wa.me/254710705376" },
      { icon: "map-pin", label: "Location", value: "Nairobi, Kenya" },
      { icon: "clock", label: "Business Hours", value: "Mon–Fri 8:00–17:00 EAT" },
      { icon: "globe", label: "Portfolio", value: "anthony-portweb.netlify.app", href: "https://anthony-portweb.netlify.app/" }
    ]
  }
};

Object.freeze(PORTFOLIO);
