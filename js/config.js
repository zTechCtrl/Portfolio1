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
    roles: ["Creative Design Team", "Video Production Studio", "Web Development", "IT Solutions"],
    summary: "zTech is a team of designers, developers, and IT specialists who turn your ideas into reality. From graphic design and video production to web development and IT support, we deliver professional solutions on time, every time.",
    cvLabel: "Download Company Profile",
    cvFile: "assets/resume.pdf" // falls back to print dialog if file missing
  },

  about: {
    bio: [
      "zTech was founded with a simple mission: help businesses grow through creative design, video production, and technology solutions. What started as a small team of passionate creatives and technicians has grown into a full-service digital agency serving clients across East Africa and beyond.",
      "We believe great results come from the intersection of creative excellence and technical reliability. Whether we're designing a brand identity, producing a corporate video, building a website, or setting up your IT infrastructure, our focus is the same: deliver solutions that work, on time and within budget.",
      "Our team brings together expertise in creative media, web development, video production, and IT support. We've helped startups launch their brands, businesses establish online presence, and organizations modernize their technology infrastructure."
    ],
    metrics: [
      { value: 5, suffix: "+", label: "Years in Business" },
      { value: 35, suffix: "+", label: "Projects Delivered" },
      { value: 21, suffix: "", label: "Technologies We Use" },
      { value: 95, suffix: "%", label: "Client Satisfaction" }
    ],
    details: [
      { icon: "map-pin", label: "Location", value: "Nairobi, Kenya" },
      { icon: "graduation-cap", label: "Expertise", value: "Creative Media, Web Dev, IT Support" },
      { icon: "languages", label: "Industries", value: "Retail, Events, Corporate" },
      { icon: "clock", label: "Availability", value: "Accepting New Projects" },
      { icon: "mail", label: "Email", value: "ztechsolutions02@gmail.com", copyable: true }
    ]
  },

  skills: {
    categories: ["All", "Creative Media", "Design Tools", "Editing Tools", "Web Development", "Programming", "IT Support"],
    items: [
      // Creative Media
      { name: "Graphic Design", level: 95, exp: "5 yrs", cat: "Creative Media", icon: "palette" },
      { name: "Video Editing", level: 90, exp: "4 yrs", cat: "Creative Media", icon: "zap" },
      { name: "Video Production", level: 85, exp: "3 yrs", cat: "Creative Media", icon: "sparkles" },
      { name: "Magazine Layout", level: 88, exp: "4 yrs", cat: "Creative Media", icon: "layout" },
      { name: "Social Media Management", level: 92, exp: "4 yrs", cat: "Creative Media", icon: "share" },
      // Design Tools
      { name: "Adobe Photoshop", level: 94, exp: "5 yrs", cat: "Design Tools", icon: "palette" },
      { name: "Adobe Illustrator", level: 90, exp: "4 yrs", cat: "Design Tools", icon: "pen-tool" },
      { name: "Adobe InDesign", level: 88, exp: "4 yrs", cat: "Design Tools", icon: "layout" },
      { name: "Canva", level: 95, exp: "5 yrs", cat: "Design Tools", icon: "palette" },
      { name: "PosterMyWall", level: 90, exp: "3 yrs", cat: "Design Tools", icon: "award" },
      // Editing Tools
      { name: "Adobe Premiere Pro", level: 88, exp: "4 yrs", cat: "Editing Tools", icon: "zap" },
      { name: "CapCut", level: 92, exp: "3 yrs", cat: "Editing Tools", icon: "sparkles" },
      { name: "DaVinci Resolve", level: 85, exp: "3 yrs", cat: "Editing Tools", icon: "zap" },
      // Web Development
      { name: "HTML5", level: 95, exp: "5 yrs", cat: "Web Development", icon: "monitor" },
      { name: "CSS3", level: 92, exp: "5 yrs", cat: "Web Development", icon: "palette" },
      { name: "JavaScript", level: 85, exp: "3 yrs", cat: "Web Development", icon: "code" },
      { name: "PHP", level: 88, exp: "4 yrs", cat: "Web Development", icon: "server" },
      { name: "Laravel", level: 85, exp: "3 yrs", cat: "Web Development", icon: "server" },
      // Programming
      { name: "Python", level: 85, exp: "3 yrs", cat: "Programming", icon: "cpu" },
      { name: "PHP Programming", level: 88, exp: "4 yrs", cat: "Programming", icon: "code" },
      // IT Support
      { name: "System Installation", level: 95, exp: "6 yrs", cat: "IT Support", icon: "shield" },
      { name: "Networking", level: 90, exp: "5 yrs", cat: "IT Support", icon: "share" },
      { name: "Printer Setup", level: 92, exp: "5 yrs", cat: "IT Support", icon: "terminal" },
      { name: "IT Maintenance", level: 94, exp: "6 yrs", cat: "IT Support", icon: "shield" }
    ],
    softSkills: [
      { icon: "puzzle", title: "Problem Solving", desc: "We break complex business challenges into elegant, scalable technical solutions." },
      { icon: "users", title: "Collaboration", desc: "We work closely with our clients, treating every project as a true partnership." },
      { icon: "refresh", title: "Agile Delivery", desc: "We ship iteratively with tight feedback loops, ensuring we're always aligned with your goals." },
      { icon: "message", title: "Clear Communication", desc: "We translate technical complexity into language stakeholders understand — no surprises." }
    ]
  },

  projects: {
    filters: ["All", "Graphic Design", "Video Production", "Web Development", "IT Solutions"],
    items: [
      {
        title: "Brand Identity for Nairobi Startup",
        desc: "Complete visual identity design including logo, brand guidelines, and marketing materials for a tech startup launching in Nairobi.",
        category: "Graphic Design",
        tech: ["Adobe Photoshop", "Adobe Illustrator", "Canva"],
        live: "#",
        repo: "#",
        color: "#00d4ff",
        caseStudy: {
          problem: "A Nairobi-based fintech startup needed a complete brand identity before launch. They had no visual presence and needed professional design to attract investors and customers.",
          architecture: "Designed a cohesive brand system including logo, color palette, typography, and brand guidelines. Created marketing materials: posters, business cards, and social media templates.",
          features: ["Custom logo design with multiple format outputs", "Brand guidelines document", "Poster and flyer templates", "Social media asset kit"],
          challenges: "Balancing modern fintech aesthetics with Kenyan cultural elements required multiple iterations and stakeholder feedback sessions.",
          outcome: "Client launched with a cohesive brand identity that helped secure seed funding. Brand templates now used across all marketing channels."
        }
      },
      {
        title: "Corporate Event Video Production",
        desc: "Full video production for a large corporate event including filming, editing, motion graphics, and final delivery for online distribution.",
        category: "Video Production",
        tech: ["Adobe Premiere Pro", "CapCut", "DaVinci Resolve"],
        live: "#",
        repo: "#",
        color: "#ff40d4",
        caseStudy: {
          problem: "A client needed professional video coverage of their annual corporate conference with 500+ attendees. They needed highlight reels, interviews, and promotional content.",
          architecture: "Filmed with professional equipment, edited in Premiere Pro for timeline management, used DaVinci Resolve for color grading, and CapCut for social media optimization.",
          features: ["Multi-camera event coverage", "Interview segments with executives", "Highlight reel for social media", "Color-graded final deliverables"],
          challenges: "Managing multiple camera angles and audio sources in post-production required careful organization and efficient workflow.",
          outcome: "Delivered 15 videos total including main event coverage, interviews, and promotional clips. Client reported 40% increase in social media engagement."
        }
      },
      {
        title: "E-commerce Website for Local Retailer",
        desc: "Custom e-commerce website built with HTML, CSS, JavaScript, and PHP for a Nairobi-based retailer to sell products online.",
        category: "Web Development",
        tech: ["HTML5", "CSS3", "JavaScript", "PHP"],
        live: "#",
        repo: "#",
        color: "#00ff88",
        caseStudy: {
          problem: "A local retailer had no online presence and was losing customers to competitors with e-commerce capabilities. They needed a simple, affordable online store.",
          architecture: "Built a responsive website with product catalog, shopping cart, and checkout system using PHP for backend and JavaScript for frontend interactivity.",
          features: ["Product catalog with categories", "Shopping cart functionality", "Payment integration", "Mobile-responsive design"],
          challenges: "Learning curve with PHP backend integration and ensuring secure payment processing required additional research and testing.",
          outcome: "Website launched successfully with 50+ products. Client reported 25% increase in sales within first 3 months."
        }
      },
      {
        title: "Magazine Layout Design",
        desc: "Complete magazine layout design including cover, articles, advertisements, and consistent visual style for a quarterly publication.",
        category: "Graphic Design",
        tech: ["Adobe InDesign", "Adobe Photoshop", "Adobe Illustrator"],
        live: "#",
        repo: "#",
        color: "#00d4ff",
        caseStudy: {
          problem: "A quarterly magazine needed professional layout design to compete with established publications. They had no in-house design team.",
          architecture: "Created a master template in Adobe InDesign with consistent grid, typography, and style guides. Designed custom graphics and imagery in Photoshop and Illustrator.",
          features: ["Master page templates for consistency", "Custom typography and fonts", "Professional cover design", "Advertisement layouts"],
          challenges: "Managing large document sizes and ensuring print-ready output quality required careful attention to file organization and export settings.",
          outcome: "Successfully delivered 4 issues with consistent design quality. Subscriber base grew by 20% after redesign."
        }
      },
      {
        title: "Office Network Setup & IT Support",
        desc: "Complete IT infrastructure setup for a new office including network configuration, printer setup, and ongoing maintenance support.",
        category: "IT Solutions",
        tech: ["Networking", "System Installation", "Hardware Setup"],
        live: "#",
        repo: "#",
        color: "#ff40d4",
        caseStudy: {
          problem: "A growing company moved to a new office with no existing IT infrastructure. They needed complete setup for 30 workstations and shared resources.",
          architecture: "Configured wired and wireless network, set up shared printers, installed systems on all workstations, and established backup and maintenance protocols.",
          features: ["Network configuration for 30+ devices", "Shared printer setup", "System installation and configuration", "Ongoing maintenance support"],
          challenges: "Coordinating with multiple vendors and ensuring compatibility between different hardware required careful planning and testing.",
          outcome: "Office fully operational within 5 days. Zero downtime in first 6 months with proactive maintenance schedule."
        }
      },
      {
        title: "Social Media Campaign Graphics",
        desc: "Comprehensive social media graphics package including posts, stories, and advertisements for a product launch campaign.",
        category: "Graphic Design",
        tech: ["Canva", "Adobe Photoshop", "PosterMyWall"],
        live: "#",
        repo: "#",
        color: "#00ff88",
        caseStudy: {
          problem: "A brand launching a new product needed cohesive social media graphics across multiple platforms for a 3-month campaign.",
          architecture: "Created a design system with consistent colors, typography, and visual elements. Produced graphics for Instagram, Facebook, Twitter, and LinkedIn using appropriate dimensions.",
          features: ["50+ social media graphics", "Platform-specific dimensions", "Animated story content", "Advertisement designs"],
          challenges: "Maintaining brand consistency across different platform requirements and optimizing for various display sizes required systematic approach.",
          outcome: "Campaign achieved 150% engagement target. Client continues to use the design system for ongoing content."
        }
      },
      {
        title: "Automated Data Processing Script",
        desc: "Custom Python script to automate data processing tasks for a business, reducing manual work from hours to minutes.",
        category: "Web Development",
        tech: ["Python", "Automation"],
        live: "#",
        repo: "#",
        color: "#00d4ff",
        caseStudy: {
          problem: "A business was spending 4+ hours daily manually processing data from multiple sources. This was error-prone and inefficient.",
          architecture: "Built a Python script to automatically fetch, process, and consolidate data from multiple sources into a unified format with error handling and logging.",
          features: ["Automated data fetching", "Data validation and cleaning", "Automated report generation", "Error logging and alerts"],
          challenges: "Handling inconsistent data formats and edge cases required robust error handling and extensive testing.",
          outcome: "Reduced processing time from 4 hours to 5 minutes. Zero errors in production over 3 months of use."
        }
      },
      {
        title: "Promotional Video Series",
        desc: "Series of short promotional videos for social media showcasing product features and benefits with professional editing and motion graphics.",
        category: "Video Production",
        tech: ["Adobe Premiere Pro", "CapCut", "DaVinci Resolve"],
        live: "#",
        repo: "#",
        color: "#ff40d4",
        caseStudy: {
          problem: "A product launch needed engaging video content to explain features and drive social media engagement.",
          architecture: "Produced 10 short videos (15-60 seconds each) with professional editing, motion graphics, and optimized output for social media platforms.",
          features: ["10 short promotional videos", "Motion graphics and animations", "Platform-optimized exports", "Consistent branding throughout"],
          challenges: "Creating engaging content within short timeframes while maintaining quality required efficient editing workflows.",
          outcome: "Videos collectively reached 50K+ views with 8% engagement rate. Client continues to produce similar content."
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
      icon: "palette",
      title: "Graphic Design & Branding",
      desc: "Professional visual design for posters, flyers, covers, and complete brand identity.",
      deliverables: ["Poster & Flyer Design", "Book/Magazine Layouts", "Brand Identity & Logos", "Social Media Graphics"]
    },
    {
      icon: "zap",
      title: "Video Production & Editing",
      desc: "Full video production services from concept to final edit using industry-standard tools.",
      deliverables: ["Video Editing & Post-Production", "Motion Graphics", "Social Media Video Content", "Promotional Videos"]
    },
    {
      icon: "monitor",
      title: "Web Development",
      desc: "Custom websites built with HTML, CSS, JavaScript, and PHP for any business need.",
      deliverables: ["Responsive Websites", "Web Applications", "E-commerce Solutions", "Website Maintenance"]
    },
    {
      icon: "code",
      title: "Custom Software Development",
      desc: "Tailored solutions using Python and PHP to automate and streamline your business processes.",
      deliverables: ["Custom Applications", "Automation Scripts", "API Integration", "Database Solutions"]
    },
    {
      icon: "shield",
      title: "IT Support & Maintenance",
      desc: "Comprehensive technical support for systems, networks, and office equipment.",
      deliverables: ["System Installation & Setup", "Network Configuration", "Printer & Hardware Setup", "Ongoing Maintenance"]
    },
    {
      icon: "share",
      title: "Social Media Management",
      desc: "Complete social media strategy and content management to grow your online presence.",
      deliverables: ["Content Creation", "Platform Management", "Engagement Strategy", "Analytics & Reporting"]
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
        title: "Why Businesses in Nairobi Need Professional Video Content",
        excerpt: "The growing importance of video content for Kenyan businesses — from social media marketing to corporate communications.",
        category: "Video Production",
        date: "Nov 18, 2025",
        readTime: "7 min read",
        content: [
          "Video content has become essential for businesses in Nairobi and across Kenya. From social media marketing to corporate communications, video is the most engaging way to reach your audience.",
          "At zTech, we've seen firsthand how businesses that invest in professional video content see higher engagement rates and better brand recall. A well-produced video can tell your story in ways that text and images simply can't.",
          "For social media, short-form content (15-60 seconds) performs exceptionally well. Platforms like TikTok, Instagram Reels, and Facebook Stories prioritize video content, making it easier to reach new audiences organically.",
          "Corporate videos are equally important. Whether it's event coverage, product demonstrations, or executive interviews, professional video builds credibility and trust with your stakeholders.",
          "The key is consistency. Regular video content keeps your audience engaged and shows that your business is active and dynamic. Start with what you can manage — even one quality video per month can make a significant impact."
        ]
      },
      {
        title: "Building Affordable Websites for Kenyan SMEs",
        excerpt: "How small and medium enterprises in Kenya can establish an online presence without breaking the bank.",
        category: "Web Development",
        date: "Oct 30, 2025",
        readTime: "6 min read",
        content: [
          "Many small and medium enterprises in Kenya operate without a website, missing out on potential customers who search online. The perception is that websites are expensive and complicated — but they don't have to be.",
          "At zTech, we specialize in building affordable, functional websites using proven technologies like HTML, CSS, JavaScript, and PHP. These technologies are reliable, well-supported, and don't require expensive licenses or specialized hosting.",
          "A basic website can include essential features: your services, contact information, and a way for customers to reach you. This alone can significantly increase your visibility and credibility.",
          "For businesses that need more, we can add e-commerce functionality, contact forms, and even custom features. The key is to start with what you need and grow from there.",
          "Having a website also improves your business's professionalism. When potential clients search for you online, finding a well-designed website builds trust. In Nairobi's competitive market, this can be the difference between winning and losing a client."
        ]
      },
      {
        title: "The Importance of Professional IT Support for Growing Businesses",
        excerpt: "Why every growing business in Kenya needs reliable IT support to avoid costly downtime and security risks.",
        category: "IT Support",
        date: "Sep 22, 2025",
        readTime: "5 min read",
        content: [
          "As businesses in Kenya grow, their IT needs become more complex. Without proper support, system failures, network issues, and security breaches can cause significant downtime and lost revenue.",
          "At zTech, we've helped numerous businesses set up their IT infrastructure from scratch. This includes network configuration, system installation, printer setup, and ongoing maintenance.",
          "The most common issue we see is reactive rather than proactive IT management. Waiting until something breaks before calling for support is always more expensive and disruptive than regular maintenance.",
          "Proactive IT support includes regular system updates, security checks, and performance monitoring. This prevents problems before they occur and keeps your business running smoothly.",
          "For businesses with remote or hybrid work arrangements, proper network setup and security are even more critical. VPNs, secure access protocols, and reliable connectivity are essential for productivity.",
          "Investing in professional IT support isn't just about fixing problems — it's about preventing them and enabling your business to grow without technical limitations."
        ]
      }
    ]
  },

  contact: {
    services: ["Graphic Design", "Video Production", "Web Development", "IT Support", "Social Media Management", "Multiple Services", "Other / Not Sure"],
    budgets: ["Under $5K", "$5K – $15K", "$15K – $50K", "$50K+", "Retainer / Ongoing", "Just exploring"]
  }
};

// Prevent accidental override
Object.freeze(PORTFOLIO);
