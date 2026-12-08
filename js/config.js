/* ============================================================
   PORTFOLIO CONFIG — Edit everything here to customize the site
   ============================================================ */
const PORTFOLIO = {

  site: {
    name: "zTech ⚡(3.0)",
    shortName: "zTech",
    initials: "Z⚡",
    tagline: "Full-Stack Developer & UI/UX Designer",
    email: "ztechsolutions02@gmail.com",
    phone: "+254 746 510 652",
    phone2: "+254 710 705 376",
    whatsapp: "254746510652",
    whatsapp2: "254710705376",
    location: "Nairobi, Kenya",
    availability: "Available for Freelance & Full-Time Roles",
    responseTime: "I typically respond within 24 hours.",
    social: {
      github: "https://github.com/alexcarter",
      linkedin: "https://linkedin.com/in/alexcarter",
      twitter: "https://x.com/alexcarter",
      dribbble: "https://dribbble.com/alexcarter",
      behance: "https://behance.net/alexcarter"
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
    headline: "I build digital products that people love to use",
    roles: ["Full-Stack Developer", "UI/UX Designer", "Systems Engineer", "Open-Source Contributor"],
    summary: "I'm a developer-creative who turns complex problems into elegant, performant interfaces. Over the past 6+ years I've shipped web apps used by hundreds of thousands — combining clean architecture, thoughtful design, and obsessive attention to detail.",
    cvLabel: "Download CV / Resume",
    cvFile: "assets/resume.pdf" // falls back to print dialog if file missing
  },

  about: {
    bio: [
      "My journey into tech started with a curiosity about how things work — disassembling PCs, then building websites for fun. That curiosity evolved into a career crafting software that is both technically robust and beautifully designed.",
      "I believe great products live at the intersection of engineering rigor and user empathy. Whether I'm architecting a microservices backend or pixel-polishing a landing page, my goal is the same: ship software that solves real problems and feels effortless to use.",
      "When I'm not coding, you'll find me contributing to open source, mentoring junior developers, or exploring photography and trail running around the Bay Area."
    ],
    metrics: [
      { value: 6, suffix: "+", label: "Years of Experience" },
      { value: 48, suffix: "+", label: "Projects Completed" },
      { value: 32, suffix: "", label: "Technologies Mastered" },
      { value: 98, suffix: "%", label: "Client Satisfaction" }
    ],
    details: [
      { icon: "map-pin", label: "Location", value: "Nairobi, Kenya" },
      { icon: "graduation-cap", label: "Education", value: "B.S. Computer Science" },
      { icon: "languages", label: "Languages", value: "English, Spanish" },
      { icon: "clock", label: "Availability", value: "Freelance & Full-Time" },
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
      { icon: "puzzle", title: "Problem Solving", desc: "Breaking ambiguous problems into elegant, testable solutions." },
      { icon: "users", title: "Technical Leadership", desc: "Mentoring teams, setting standards, and driving architecture decisions." },
      { icon: "refresh", title: "Agile Collaboration", desc: "Fluent in Scrum & Kanban — shipping iteratively with tight feedback loops." },
      { icon: "message", title: "Communication", desc: "Translating technical complexity into language stakeholders actually understand." }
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
        role: "Senior Full-Stack Engineer",
        org: "TechNova Inc.",
        period: "2022 — Present",
        location: "San Francisco, CA",
        points: [
          "Lead engineer for a payments platform serving 2M+ daily transactions",
          "Designed event-driven microservices architecture reducing p99 latency by 45%",
          "Mentor a team of 5 engineers; established code review and testing standards",
          "Shipped 15+ features across web dashboard and mobile apps"
        ]
      },
      {
        role: "Full-Stack Developer",
        org: "DataPulse Analytics",
        period: "2019 — 2022",
        location: "Remote",
        points: [
          "Built real-time analytics dashboards processing 2M+ events/day",
          "Migrated legacy monolith to Next.js + Node.js microservices (40% faster builds)",
          "Introduced TypeScript across the codebase, cutting prod bugs by ~30%",
          "Owned CI/CD pipeline reducing deploy time from 45min to 8min"
        ]
      },
      {
        role: "Frontend Developer",
        org: "BrightMedia Studio",
        period: "2017 — 2019",
        location: "Austin, TX",
        points: [
          "Delivered 20+ marketing sites and web apps for agency clients",
          "Created reusable component library adopted across all client projects",
          "Improved average Lighthouse score from 62 to 95 across client portfolio"
        ]
      }
    ],
    education: [
      {
        role: "B.S. Computer Science",
        org: "University of Washington",
        period: "2013 — 2017",
        location: "Seattle, WA",
        points: [
          "Graduated cum laude, GPA 3.8/4.0",
          "Focus on distributed systems and human-computer interaction",
          "Teaching assistant for Data Structures & Algorithms"
        ]
      },
      {
        role: "High School Diploma",
        org: "Lincoln High School",
        period: "2009 — 2013",
        location: "Portland, OR",
        points: ["National Merit Scholar", "Robotics Team Captain — regional champions 2012"]
      }
    ],
    certs: [
      {
        role: "AWS Solutions Architect — Associate",
        org: "Amazon Web Services",
        period: "2023",
        location: "Online",
        points: ["Scored 912/1000 on certification exam"]
      },
      {
        role: "Certified Kubernetes Application Developer (CKAD)",
        org: "CNCF",
        period: "2022",
        location: "Online",
        points: ["Validated expertise in Kubernetes app deployment & ops"]
      },
      {
        role: "Google UX Design Professional Certificate",
        org: "Coursera / Google",
        period: "2021",
        location: "Online",
        points: ["Completed 8-course UX program with distinction"]
      },
      {
        role: "Chapter Lead — Developer Community",
        org: "GDG Cloud & React Meetup",
        period: "2020 — Present",
        location: "San Francisco",
        points: [
          "Organize monthly meetups averaging 80+ attendees",
          "Mentor 15+ early-career developers through structured programs"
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
      quote: "Alex is the rare engineer who sweats the pixels AND the database schema. He rebuilt our checkout flow and conversion jumped 23% in a month. Absolute professional.",
      name: "Sarah Kim",
      role: "VP of Product",
      org: "ShopNova",
      rating: 5,
      initials: "SK",
      color: "#6366f1"
    },
    {
      quote: "Working with Alex on our design system was transformative. He bridged the gap between design and engineering better than anyone I've hired — components shipped 3x faster.",
      name: "Marcus Chen",
      role: "Design Director",
      org: "Lumen Labs",
      rating: 5,
      initials: "MC",
      color: "#f59e0b"
    },
    {
      quote: "We needed our fraud detection API rebuilt from scratch in 6 weeks. Alex delivered in 4, under budget, and it now catches 94% of fraud in real time. Incredible work.",
      name: "Elena Rodriguez",
      role: "CTO",
      org: "PayFlow Financial",
      rating: 5,
      initials: "ER",
      color: "#ec4899"
    },
    {
      quote: "Alex mentored two of our junior devs while leading our platform rewrite. His technical leadership and calm under pressure made a hard project feel manageable.",
      name: "David Okafor",
      role: "Engineering Manager",
      org: "DataPulse",
      rating: 5,
      initials: "DO",
      color: "#10b981"
    },
    {
      quote: "The brand identity Alex created for our startup launch exceeded every expectation. Investors literally commented on the website during our pitch. 10/10 would hire again.",
      name: "Priya Sharma",
      role: "Founder & CEO",
      org: "Verde Skincare",
      rating: 5,
      initials: "PS",
      color: "#0ea5e9"
    },
    {
      quote: "Clear communicator, meticulous coder, and genuinely cares about the outcome. Alex turned our vague idea into a polished product our users love. Highly recommended.",
      name: "James Wilson",
      role: "Product Lead",
      org: "Atlas Team",
      rating: 5,
      initials: "JW",
      color: "#8b5cf6"
    }
  ],

  blog: {
    posts: [
      {
        title: "Building Real-Time Apps Without Losing Your Mind",
        excerpt: "WebSockets, SSE, polling, CRDTs — a practical guide to choosing the right real-time architecture for your app, with battle-tested patterns.",
        category: "Architecture",
        date: "Nov 18, 2025",
        readTime: "8 min read",
        content: [
          "Real-time features are where most web apps either shine or fall apart. The choice between WebSockets, Server-Sent Events, polling, or CRDT-based sync isn't just technical — it shapes your entire architecture.",
          "Start with your actual requirements. If you need bidirectional communication (chat, collaborative editing), WebSockets or a library like Socket.io is usually the answer. If it's one-way server→client updates (notifications, live feeds), SSE is dramatically simpler and works over plain HTTP.",
          "Polling is fine for infrequent updates and terrible for everything else — each request has full HTTP overhead and you're burning battery/data on the client. The exception: polling with exponential backoff is a surprisingly resilient fallback when your WebSocket connection drops.",
          "For collaborative editing, don't roll your own CRDT implementation unless you have a team of distributed systems experts. Libraries like Yjs and Automerge have solved the genuinely hard problems — conflict resolution, offline sync, operational transforms.",
          "The pattern I've landed on across projects: a persistent WebSocket connection for live state, an event-sourced backend for durability, and optimistic UI updates so users never wait on the network. Ship it, measure it, and iterate based on what your users actually do."
        ]
      },
      {
        title: "The Case for TypeScript Everywhere (Even Your Scripts)",
        excerpt: "Why I migrated every project to TypeScript — including small utilities — and how it paid for itself within months.",
        category: "Engineering",
        date: "Oct 30, 2025",
        readTime: "6 min read",
        content: [
          "When I started advocating for TypeScript everywhere, people called it overkill for small scripts. Three years and dozens of projects later, I'm convinced: the type system pays for itself almost immediately.",
          "The biggest win isn't catching bugs — it's communication. Types are executable documentation that never goes stale. When you write a function signature, the compiler verifies that every caller respects your contract. That's worth more than any style guide.",
          "There's also a hidden productivity boost: autocomplete and inline type information turn your editor into a knowledge base. Hovering over a function tells you exactly what it expects and returns. No more context-switching to read implementation files.",
          "For teams, TypeScript dramatically reduces review friction. Code reviews shift from 'is this correct?' to 'is this the right design?' — the types handle the correctness layer.",
          "Start small: add TypeScript to new code first, then migrate hot paths, then everything else. Use `strict: true` from day one — it's painful for an afternoon and saves you months of null-check bugs."
        ]
      },
      {
        title: "Design Systems That Engineers Actually Use",
        excerpt: "The difference between a design system that ships and one that dies in Figma — lessons from building Lumen.",
        category: "Design Engineering",
        date: "Sep 22, 2025",
        readTime: "7 min read",
        content: [
          "Most design systems fail not because of bad design, but because engineers don't adopt them. Here's what I learned building Lumen, a system used by 4 product teams.",
          "Rule one: the system must be faster than the alternative. If using a component takes longer than writing a new one, it will be bypassed. We optimized for the 80% use case — sensible defaults, minimal props, and escape hatches for the other 20%.",
          "Documentation is a feature, not an afterthought. Every component needs a live example, prop table, and at least one 'don't do this' pattern. Storybook became our single source of truth — if it's not in Storybook, it doesn't exist.",
          "Keep tokens synchronized with design tools. We built a Figma → code pipeline that auto-generated CSS variables. When designers updated a color token, developers got a PR automatically. Zero drift, zero arguments.",
          "Finally: treat your design system as a product with users. Collect feedback, measure adoption, deprecate ruthlessly. A system with 40 great components beats one with 200 mediocre ones every time."
        ]
      }
    ]
  },

  contact: {
    services: ["Full-Stack Web Development", "API & Database Architecture", "UI/UX & Brand Identity", "Performance Engineering", "IT Infrastructure & Consulting", "Mobile & Cross-Platform Apps", "Other / Not Sure"],
    budgets: ["Under $5K", "$5K – $15K", "$15K – $50K", "$50K+", "Retainer / Ongoing", "Just exploring"]
  }
};

// Prevent accidental override
Object.freeze(PORTFOLIO);
