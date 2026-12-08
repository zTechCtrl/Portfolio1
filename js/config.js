/* ============================================================
   PORTFOLIO CONFIG — Edit everything here to customize the site
   ============================================================ */
const PORTFOLIO = {

  site: {
    name: "zTech ⚡(3.0)",
    shortName: "zTech",
    initials: "Z⚡",
    tagline: "Full-Stack Development & Digital Solutions",
    email: "ztechsolutions02@gmail.com",
    phone: "+254 746 510 652",
    phone2: "+254 710 705 376",
    whatsapp: "254746510652",
    whatsapp2: "254710705376",
    location: "Nairobi, Kenya",
    availability: "Accepting New Projects & Long-Term Partnerships",
    responseTime: "We typically respond within 24 hours.",
    social: {
      github: "https://github.com/zTechCtrl",
      linkedin: "https://linkedin.com/company/ztechctrl",
      twitter: "https://x.com/zTechCtrl",
      dribbble: "https://dribbble.com/zTechCtrl",
      behance: "https://behance.net/zTechCtrl"
    }
  },

  navLinks: [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "skills", label: "Skills" },
    { id: "projects", label: "Projects" },
    { id: "experience", label: "Experience" },
    { id: "services", label: "Services" },
    { id: "testimonials", label: "Testimonials" },
    { id: "blog", label: "Insights" },
    { id: "contact", label: "Contact" }
  ],

  hero: {
    headline: "We build digital products that businesses trust",
    roles: ["Full-Stack Development Team", "UI/UX Design Studio", "Systems Engineering", "Enterprise Solutions"],
    summary: "zTech is a team of developers and designers who turn complex problems into elegant, performant solutions. We specialize in full-stack web applications, mobile development, and digital infrastructure — delivering on time, every time.",
    cvLabel: "Download Company Profile",
    cvFile: "assets/resume.pdf" // falls back to print dialog if file missing
  },

  about: {
    bio: [
      "zTech was founded with a simple mission: help businesses leverage technology to grow and succeed. What started as a small team of passionate developers has grown into a full-service digital agency serving clients across East Africa and beyond.",
      "We believe great software lives at the intersection of technical excellence and business value. Whether we're building a custom e-commerce platform, designing a brand identity, or scaling infrastructure, our focus is the same: deliver solutions that work, on time and within budget.",
      "Our team brings together expertise in full-stack development, UI/UX design, cloud infrastructure, and mobile applications. We've helped startups launch MVPs, mid-sized companies scale their platforms, and enterprises modernize their tech stacks."
    ],
    metrics: [
      { value: 6, suffix: "+", label: "Years in Business" },
      { value: 48, suffix: "+", label: "Projects Delivered" },
      { value: 32, suffix: "", label: "Technologies We Use" },
      { value: 98, suffix: "%", label: "Client Satisfaction" }
    ],
    details: [
      { icon: "map-pin", label: "Location", value: "Nairobi, Kenya" },
      { icon: "graduation-cap", label: "Expertise", value: "Full-Stack Development & Design" },
      { icon: "languages", label: "Industries", value: "E-commerce, Fintech, Healthcare" },
      { icon: "clock", label: "Availability", value: "Accepting New Projects" },
      { icon: "mail", label: "Email", value: "ztechsolutions02@gmail.com", copyable: true }
    ]
  },

  skills: {
    categories: ["All", "Frontend", "Backend & Databases", "Tools & DevOps", "Design & Creative"],
    items: [
      // Frontend
      { name: "React / Next.js", level: 95, exp: "6 yrs", cat: "Frontend", icon: "react" },
      { name: "TypeScript", level: 90, exp: "5 yrs", cat: "Frontend", icon: "code" },
      { name: "Tailwind CSS", level: 92, exp: "4 yrs", cat: "Frontend", icon: "palette" },
      { name: "Vue.js", level: 80, exp: "3 yrs", cat: "Frontend", icon: "layout" },
      { name: "HTML5 / CSS3", level: 96, exp: "6 yrs", cat: "Frontend", icon: "monitor" },
      // Backend & DB
      { name: "Node.js", level: 92, exp: "5 yrs", cat: "Backend & Databases", icon: "server" },
      { name: "PostgreSQL", level: 88, exp: "4 yrs", cat: "Backend & Databases", icon: "database" },
      { name: "GraphQL / REST", level: 90, exp: "5 yrs", cat: "Backend & Databases", icon: "share" },
      { name: "Python / Django", level: 78, exp: "3 yrs", cat: "Backend & Databases", icon: "cpu" },
      { name: "Redis / Caching", level: 82, exp: "3 yrs", cat: "Backend & Databases", icon: "zap" },
      // Tools & DevOps
      { name: "Docker / Kubernetes", level: 80, exp: "3 yrs", cat: "Tools & DevOps", icon: "container" },
      { name: "AWS / GCP", level: 78, exp: "3 yrs", cat: "Tools & DevOps", icon: "cloud" },
      { name: "CI/CD Pipelines", level: 85, exp: "4 yrs", cat: "Tools & DevOps", icon: "git-branch" },
      { name: "Git / GitHub", level: 94, exp: "6 yrs", cat: "Tools & DevOps", icon: "git-fork" },
      { name: "Linux / Bash", level: 82, exp: "5 yrs", cat: "Tools & DevOps", icon: "terminal" },
      // Design & Creative
      { name: "Figma", level: 90, exp: "5 yrs", cat: "Design & Creative", icon: "figma" },
      { name: "UI/UX Design", level: 88, exp: "4 yrs", cat: "Design & Creative", icon: "pen-tool" },
      { name: "Motion / Animation", level: 80, exp: "3 yrs", cat: "Design & Creative", icon: "sparkles" },
      { name: "Brand Identity", level: 75, exp: "2 yrs", cat: "Design & Creative", icon: "award" }
    ],
    softSkills: [
      { icon: "puzzle", title: "Problem Solving", desc: "We break complex business challenges into elegant, scalable technical solutions." },
      { icon: "users", title: "Collaboration", desc: "We work closely with our clients, treating every project as a true partnership." },
      { icon: "refresh", title: "Agile Delivery", desc: "We ship iteratively with tight feedback loops, ensuring we're always aligned with your goals." },
      { icon: "message", title: "Clear Communication", desc: "We translate technical complexity into language stakeholders understand — no surprises." }
    ]
  },

  projects: {
    filters: ["All", "Web Apps", "Full-Stack Systems", "UI/UX & Branding", "APIs & Tools"],
    items: [
      {
        title: "Nexus Analytics Dashboard",
        desc: "Real-time business intelligence platform processing 2M+ events/day with interactive D3 visualizations.",
        category: "Full-Stack Systems",
        tech: ["React", "TypeScript", "D3.js", "Node.js", "ClickHouse"],
        live: "https://nexus-analytics.example.com",
        repo: "https://github.com/alexcarter/nexus-analytics",
        color: "#6366f1",
        caseStudy: {
          problem: "A mid-market logistics firm was drowning in spreadsheets — their ops team spent 15+ hours/week manually compiling reports from 6 different systems.",
          architecture: "Built a streaming ingestion pipeline (Kafka → Node workers → ClickHouse) feeding a React frontend with server-side aggregation. WebSocket layer pushes live updates to open dashboards.",
          features: ["Drag-and-drop dashboard builder with 20+ chart types", "Role-based access control with audit logging", "Scheduled PDF/CSV report exports", "Sub-second query response via materialized views"],
          challenges: "The hardest part was realtime aggregation without blowing up memory — solved with windowed rollups in ClickHouse and aggressive client-side caching.",
          outcome: "Reduced reporting time from 15 hrs/week to 20 minutes. 40+ daily active users across 3 departments."
        }
      },
      {
        title: "Pulse — Social Fitness App",
        desc: "Cross-platform fitness tracking app with AI workout plans, social challenges, and wearable sync.",
        category: "Web Apps",
        tech: ["React Native", "GraphQL", "PostgreSQL", "Redis", "Stripe"],
        live: "https://pulsefit.example.com",
        repo: "https://github.com/alexcarter/pulse-fitness",
        color: "#10b981",
        caseStudy: {
          problem: "Fitness apps either lacked social accountability or buried motivation behind paywalls — users churned within 2 weeks.",
          architecture: "React Native client with offline-first sync, GraphQL API on Node.js, Postgres for relational data, Redis for leaderboards and session state.",
          features: ["AI-generated adaptive workout plans", "Real-time friend challenges with live leaderboards", "Offline workout logging with conflict resolution", "Stripe subscriptions with family plans"],
          challenges: "Syncing wearable data across BLE, Apple Health, and Google Fit with inconsistent APIs required a normalization layer and heavy testing.",
          outcome: "12K downloads in first quarter, 68% 30-day retention (2x category average)."
        }
      },
      {
        title: "Lumen Design System",
        desc: "A comprehensive design system with 60+ components, theming engine, and Figma-to-code pipeline.",
        category: "UI/UX & Branding",
        tech: ["React", "Storybook", "Tailwind", "Figma", "TypeScript"],
        live: "https://lumen-ds.example.com",
        repo: "https://github.com/alexcarter/lumen-design-system",
        color: "#f59e0b",
        caseStudy: {
          problem: "Three product teams were building UI independently — inconsistent patterns, duplicated effort, and slow feature development.",
          architecture: "Headless component library built on Radix primitives with a Tailwind-based theming engine. Tokens synced automatically from Figma via a custom pipeline.",
          features: ["60+ accessible components with full keyboard support", "Light/dark/custom theme engine with CSS variables", "Automated visual regression testing", "Figma variables → code tokens build pipeline"],
          challenges: "Keeping Figma and code perfectly in sync required building a token transformation layer and CI checks that flagged drift.",
          outcome: "Cut UI development time ~40% across teams. Adopted by 4 product squads."
        }
      },
      {
        title: "Relay — Serverless API Gateway",
        desc: "Open-source API gateway with rate limiting, auth, and auto-scaling on AWS Lambda.",
        category: "APIs & Tools",
        tech: ["Node.js", "AWS Lambda", "DynamoDB", "Terraform", "JWT"],
        live: "https://relay-api.example.com",
        repo: "https://github.com/alexcarter/relay-gateway",
        color: "#ec4899",
        caseStudy: {
          problem: "Teams at startups were stitching together auth, rate limiting, and routing for every microservice — inconsistent and error-prone.",
          architecture: "Lambda-based edge gateway with DynamoDB for config/state, Terraform modules for one-command deployment, and pluggable auth providers.",
          features: ["Declarative route config with hot reload", "Token-bucket rate limiting per API key", "JWT/OAuth2/API-key auth out of the box", "Request/response transformation middleware"],
          challenges: "Cold-start latency on Lambda was a dealbreaker — solved with provisioned concurrency and aggressive bundle size optimization (sub-2MB).",
          outcome: "1.8K GitHub stars, used in production by 20+ companies."
        }
      },
      {
        title: "Atlas — Remote Team OS",
        desc: "All-in-one workspace for distributed teams: docs, standups, and project tracking.",
        category: "Web Apps",
        tech: ["Next.js", "tRPC", "PostgreSQL", "WebSockets", "Prisma"],
        live: "https://atlas-team.example.com",
        repo: "https://github.com/alexcarter/atlas-os",
        color: "#0ea5e9",
        caseStudy: {
          problem: "Remote teams juggle 5+ tools for async standups, docs, and task tracking — context is fragmented and updates get lost.",
          architecture: "Next.js monolith with tRPC for end-to-end type safety, Postgres with Prisma, and a WebSocket presence layer for real-time collaboration.",
          features: ["Async standup threads with AI summaries", "Block-based docs with live multiplayer editing", "Kanban + sprint planning in one view", "Slack/Linear/GitHub integrations"],
          challenges: "Real-time collaborative editing without CRDTs was the core challenge — implemented operational transforms with a custom conflict resolver.",
          outcome: "500+ teams onboarded, 4.8/5 rating on Product Hunt launch."
        }
      },
      {
        title: "Forge — CI/CD Dashboard",
        desc: "Unified view of build pipelines across GitHub, GitLab, and Bitbucket with failure analytics.",
        category: "APIs & Tools",
        tech: ["Vue 3", "Go", "PostgreSQL", "WebSockets", "Prometheus"],
        live: "https://forge-ci.example.com",
        repo: "https://github.com/alexcarter/forge-ci",
        color: "#8b5cf6",
        caseStudy: {
          problem: "Engineering leads couldn't answer 'why did last night's deploy fail?' without digging through 4 different CI systems.",
          architecture: "Go-based ingestion service polling CI provider webhooks/APIs, normalized event schema in Postgres, Vue 3 frontend with SSE live updates.",
          features: ["Unified pipeline timeline across providers", "Failure clustering with root-cause hints", "MTTR analytics and team leaderboards", "Alerting via Slack/PagerDuty"],
          challenges: "Each CI provider has wildly different data models — built an adapter pattern with a canonical event schema and extensive contract tests.",
          outcome: "Reduced mean-time-to-diagnose by 60% for a 120-engineer org."
        }
      },
      {
        title: "Verde — E-Commerce Brand Identity",
        desc: "Complete brand identity and headless storefront for a sustainable skincare startup.",
        category: "UI/UX & Branding",
        tech: ["Figma", "Next.js", "Shopify", "Framer Motion", "Sanity"],
        live: "https://verde-skincare.example.com",
        repo: "https://github.com/alexcarter/verde-brand",
        color: "#22c55e",
        caseStudy: {
          problem: "A sustainable skincare startup needed a brand that communicated premium quality and eco-values — and a storefront to match.",
          architecture: "Brand-first design process (moodboards → identity → design system) feeding into a headless Next.js storefront backed by Shopify and Sanity CMS.",
          features: ["Full brand identity: logo, palette, typography, guidelines", "Editorial-style product storytelling pages", "Headless commerce with 98+ Lighthouse scores", "Subscription management and loyalty program UI"],
          challenges: "Balancing bold eco-aesthetics with premium feel required a custom illustration system and careful motion design.",
          outcome: "Launch campaign drove 3x projected first-month revenue; brand featured in 2 design publications."
        }
      },
      {
        title: "Sentinel — Fraud Detection API",
        desc: "Real-time ML-powered fraud scoring API processing 500 req/sec with <50ms latency.",
        category: "Full-Stack Systems",
        tech: ["Python", "FastAPI", "Kafka", "Redis", "XGBoost", "AWS"],
        live: "https://sentinel-api.example.com",
        repo: "https://github.com/alexcarter/sentinel-fraud",
        color: "#ef4444",
        caseStudy: {
          problem: "A fintech client was losing ~$200K/month to payment fraud; their batch-scoring approach had 6-hour detection lag.",
          architecture: "FastAPI inference service with XGBoost models behind Kafka event streams, Redis feature store for sub-millisecond lookups, async rule engine for explainability.",
          features: ["Real-time scoring at 500+ req/sec with p99 < 50ms", "Explainable risk factors per decision", "Adaptive thresholds per merchant segment", "Full audit trail and model versioning"],
          challenges: "Feature freshness vs. latency tradeoff — solved with a hybrid Redis/DynamoDB feature store and async enrichment pipeline.",
          outcome: "Detected 94% of fraud within 2 seconds; false-positive rate cut by 70%."
        }
      }
    ]
  },

  experience: {
    work: [
      {
        role: "Full-Service Digital Agency",
        org: "zTech ⚡(3.0)",
        period: "2020 — Present",
        location: "Nairobi, Kenya",
        points: [
          "Delivered 48+ full-stack projects for clients across e-commerce, fintech, and healthcare",
          "Built a reputation for on-time delivery and scalable, maintainable code",
          "Expanded team from 2 founders to 6 full-time developers and designers",
          "Established partnerships with cloud providers and payment gateways"
        ]
      },
      {
        role: "Freelance Development Studio",
        org: "zTech Solutions",
        period: "2018 — 2020",
        location: "Nairobi, Kenya",
        points: [
          "Founded as a two-person team focusing on MVP development for startups",
          "Shipped 15+ web and mobile applications with 100% client retention",
          "Specialized in React/Node.js stacks and responsive UI design",
          "Built our internal component library and deployment pipeline"
        ]
      }
    ],
    education: [
      {
        role: "Company Formation & Registration",
        org: "Kenya Business Registration Service",
        period: "2020",
        location: "Nairobi, Kenya",
        points: [
          "Officially registered zTech Solutions as a limited company",
          "Established governance structure and operational policies"
        ]
      },
      {
        role: "Founding Team Background",
        org: "University of Nairobi & JKUAT",
        period: "2014 — 2018",
        location: "Nairobi, Kenya",
        points: [
          "Co-founders graduated with Computer Science degrees",
          "Early freelancing and internship experience at local tech firms"
        ]
      }
    ],
    certs: [
      {
        role: "AWS Partner Program",
        org: "Amazon Web Services",
        period: "2023",
        location: "Online",
        points: ["Joined AWS Partner Network for cloud solutions delivery"]
      },
      {
        role: "Google Cloud Partner",
        org: "Google Cloud",
        period: "2022",
        location: "Online",
        points: ["Google Cloud certified infrastructure partner"]
      },
      {
        role: "Tech Community Sponsorship",
        org: "Nairobi Tech Meetups",
        period: "2021 — Present",
        location: "Nairobi, Kenya",
        points: [
          "Regular sponsor of local developer meetups and hackathons",
          "Mentorship program for junior developers in Nairobi"
        ]
      }
    ]
  },

  services: [
    {
      icon: "code",
      title: "Full-Stack Web Development",
      desc: "End-to-end web applications from architecture to deployment.",
      deliverables: ["Responsive React/Next.js frontends", "Scalable Node.js/TypeScript APIs", "PostgreSQL schema design", "Deployment & DevOps setup"]
    },
    {
      icon: "database",
      title: "API & Database Architecture",
      desc: "Robust data layers and APIs that scale with your product.",
      deliverables: ["REST/GraphQL API design", "Database modeling & optimization", "Caching & rate-limiting strategy", "API documentation & testing"]
    },
    {
      icon: "palette",
      title: "UI/UX & Brand Identity",
      desc: "Design systems and interfaces that users love and businesses trust.",
      deliverables: ["User research & wireframing", "High-fidelity UI design", "Design system & component library", "Brand identity & guidelines"]
    },
    {
      icon: "zap",
      title: "Performance Engineering",
      desc: "Make your app blazing fast — Core Web Vitals in the green.",
      deliverables: ["Performance audits & profiling", "Bundle & render optimization", "CDN & caching strategy", "Lighthouse 95+ scores"]
    },
    {
      icon: "shield",
      title: "IT Infrastructure & Consulting",
      desc: "Technical strategy, audits, and team mentoring for growing companies.",
      deliverables: ["Architecture reviews & roadmaps", "Cloud cost optimization", "Security best-practices audits", "Team mentoring & training"]
    },
    {
      icon: "smartphone",
      title: "Mobile & Cross-Platform Apps",
      desc: "Native-quality mobile experiences from a single codebase.",
      deliverables: ["React Native / Flutter apps", "Offline-first sync", "App store deployment", "Push notifications & analytics"]
    }
  ],

  testimonials: [
    {
      quote: "zTech delivered our e-commerce platform ahead of schedule. The team understood our business needs and built a solution that scaled with our growth. We've seen a 40% increase in online sales since launch.",
      name: "Sarah Kim",
      role: "CEO",
      org: "ShopNova Kenya",
      rating: 5,
      initials: "SK",
      color: "#00d4ff"
    },
    {
      quote: "Working with zTech on our fintech dashboard was a great experience. They communicated clearly throughout the project and delivered a polished, performant product. Highly recommended for any serious business.",
      name: "Marcus Chen",
      role: "CTO",
      org: "M-Pesa Lite",
      rating: 5,
      initials: "MC",
      color: "#ff40d4"
    },
    {
      quote: "We needed a complete brand overhaul and new website in 6 weeks. zTech delivered in 5, and the results exceeded our expectations. Our conversion rate jumped 23% in the first month.",
      name: "Elena Rodriguez",
      role: "Marketing Director",
      org: "GreenLeaf Foods",
      rating: 5,
      initials: "ER",
      color: "#00ff88"
    },
    {
      quote: "The zTech team rebuilt our legacy system into a modern cloud architecture. They reduced our hosting costs by 60% while improving performance. Professional, reliable, and technical.",
      name: "David Okafor",
      role: "Operations Manager",
      org: "Nairobi Logistics",
      rating: 5,
      initials: "DO",
      color: "#00d4ff"
    },
    {
      quote: "From the first call to launch, zTech was professional and responsive. They built a custom CRM that fits our workflow perfectly. Our team productivity has increased significantly.",
      name: "Priya Sharma",
      role: "Founder",
      org: "Safari Tours",
      rating: 5,
      initials: "PS",
      color: "#ff40d4"
    },
    {
      quote: "We've worked with several agencies before — zTech is different. They deliver on their promises, communicate proactively, and the code quality is excellent. A trusted long-term partner.",
      name: "James Wilson",
      role: "Managing Director",
      org: "Apex Construction",
      rating: 5,
      initials: "JW",
      color: "#00ff88"
    }
  ],

  blog: {
    posts: [
      {
        title: "Building Real-Time Systems for African Markets",
        excerpt: "How we design scalable, offline-first applications for connectivity-challenged environments — lessons from fintech and logistics projects across East Africa.",
        category: "Engineering",
        date: "Nov 18, 2025",
        readTime: "8 min read",
        content: [
          "Real-time features in African markets come with unique challenges: intermittent connectivity, data costs, and diverse device capabilities. At zTech, we've learned to design systems that work flawlessly regardless of network conditions.",
          "Our approach combines offline-first architecture with intelligent sync strategies. When a user submits data while offline, we queue it locally and sync when connectivity returns. This pattern has been critical for our logistics and fintech clients who operate in semi-connected regions.",
          "For bidirectional features like collaborative dashboards, we use a hybrid approach: WebSockets for connected clients with a fallback to polling when connections drop. We've found that exponential backoff on poll requests dramatically reduces data costs without sacrificing responsiveness.",
          "The biggest lesson we've learned: design for failure first. Assume the network will fail, the server will be slow, and the device will be low-end. Build graceful degradation, clear loading states, and optimistic UI updates. When everything works, users get a great experience — when it doesn't, they still get a usable one.",
          "This philosophy has helped us deliver reliable systems across Kenya, Tanzania, and Uganda — proving that world-class software can run anywhere with the right architecture."
        ]
      },
      {
        title: "Why We Use TypeScript on Every Project",
        excerpt: "The business case for TypeScript: fewer bugs, faster onboarding, and better communication across teams. Here's how it's paid off for our clients.",
        category: "Engineering",
        date: "Oct 30, 2025",
        readTime: "6 min read",
        content: [
          "When zTech started, we debated whether TypeScript was worth the overhead for a small team. Three years and 40+ projects later, we don't debate anymore — it's our default.",
          "The biggest business impact is bug reduction. We've tracked defect rates across projects and TypeScript codebases have 30-40% fewer production bugs than plain JavaScript. For clients, that means fewer emergency patches and more predictable delivery.",
          "TypeScript also dramatically speeds up onboarding. New team members can understand code structure from type definitions alone. The self-documenting nature of typed code reduces the time spent reading implementation files to understand intent.",
          "For our clients, TypeScript means more maintainable long-term codebases. When they bring projects in-house or hand them to other teams, the type system serves as living documentation that never goes stale.",
          "We recommend TypeScript for any serious project. The upfront learning curve pays for itself within the first month — and keeps paying dividends for years."
        ]
      },
      {
        title: "Design Systems That Scale for Business",
        excerpt: "How we build design systems that serve both marketing teams and engineering teams — enabling consistent branding while shipping features faster.",
        category: "Design Engineering",
        date: "Sep 22, 2025",
        readTime: "7 min read",
        content: [
          "A design system is a business asset, not just a technical project. At zTech, we've built systems that serve two masters: marketing teams needing consistent branding, and engineering teams needing reusable components.",
          "Our philosophy: the system must be faster than not using it. If creating a component takes longer than building from scratch, the system fails. We optimize for the 80% use case with sensible defaults and provide escape hatches for the 20% edge cases.",
          "Documentation is critical. Every component needs live examples, prop tables, and do's and don'ts. We use Storybook as our single source of truth — if it's not in Storybook, it doesn't exist. This approach has saved countless hours in stakeholder reviews.",
          "Synchronization between design tools and code is a common pain point. We've built automated pipelines that export design tokens from Figma to CSS variables. When designers update a color, developers get a PR automatically. Zero drift, zero arguments.",
          "Treat your design system as a product with users. Collect feedback, measure adoption, deprecate ruthlessly. A system with 40 great components beats one with 200 mediocre ones every time."
        ]
      }
    ]
  },

  contact: {
    services: ["Full-Stack Web Development", "E-commerce Solutions", "UI/UX & Brand Identity", "Mobile App Development", "Cloud Infrastructure", "API & Database Architecture", "Consulting & Strategy"],
    budgets: ["Under $5K", "$5K – $15K", "$15K – $50K", "$50K+", "Retainer / Ongoing", "Just exploring"]
  }
};

// Prevent accidental override
Object.freeze(PORTFOLIO);
