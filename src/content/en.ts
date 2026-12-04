// English content. The Arabic file (ar.ts) must match this shape exactly.
// Items in [SQUARE BRACKETS] are placeholders waiting for real details.

export const services = [
  "ai-automation",
  "ai-data",
  "cloud-devops",
  "app-development",
  "cybersecurity",
] as const;
export type ServiceSlug = (typeof services)[number];

const en = {
  meta: {
    title: "Talos — AI, Cloud & Cybersecurity Engineering",
    description:
      "Talos builds enterprise AI, cloud and software that work hard and stay protected. 800+ engineers, 4 global delivery hubs, ISO 27001 and SOC 2 Type II.",
  },
  nav: {
    home: "Home",
    services: "Services",
    work: "Work",
    insights: "Insights",
    about: "About",
    careers: "Careers",
    contact: "Contact",
    cta: "Start a project",
    tagline: "AI · Cloud · Security",
    switchTo: "عربي",
    switchLabel: "Switch to Arabic",
    menu: "Menu",
    close: "Close",
  },
  hero: {
    tagline: "AI, cloud and software — engineered to protect.",
    leftA: "Build boldly.",
    leftB: "Stay protected.",
    stats: "17+ years · 800+ engineers",
    stats2: "4 global delivery hubs",
    cta: "Explore services",
    cards: {
      threat: "Threat blocked",
      threatSub: "auto-response",
      ai: "AI inference",
      uptime: "Uptime",
      pipeline: "ML pipeline · live",
      cloud: "AWS · Azure · GCP",
      terminal1: "k8s cluster ready",
      terminal2: "zero-trust enforced",
    },
  },
  marquee: [
    "AI Automation",
    "AI & Data",
    "Cloud & DevOps",
    "App Development",
    "Cybersecurity",
    "MLOps",
    "Zero Trust",
    "Cloud Migration",
  ],
  home: {
    servicesEyebrow: "What we do",
    servicesTitle: "Five disciplines. One guardian.",
    servicesIntro:
      "From the first model to the last firewall rule, we design, build and protect the systems your business runs on.",
    viewService: "View service",
    allServices: "All services",
    statsEyebrow: "Who we are",
    statsTitle: "Built over 17 years. Trusted by teams that can't afford downtime.",
    stats: [
      { value: "17", suffix: "+", label: "Years building digital solutions" },
      { value: "800", suffix: "+", label: "Engineers & specialists" },
      { value: "73", suffix: "%", label: "Client retention" },
      { value: "4", suffix: "", label: "Global delivery hubs" },
    ],
    workEyebrow: "Selected work",
    workTitle: "Proof, not promises.",
    workAll: "See all work",
    logosTitle: "Trusted by technology leaders",
    whyEyebrow: "Why Talos",
    whyTitle: "Built for production. Not for the slide deck.",
    why: [
      {
        title: "AI engineers, not just data scientists",
        body: "We ship production-ready AI with clean data pipelines and measurable business impact — not demos that die after the pilot.",
      },
      {
        title: "Product mindset",
        body: "Every solution starts from real users and clear business goals, so it keeps creating value long after launch day.",
      },
      {
        title: "Delivery you can plan around",
        body: "Short, focused cycles keep scope, risk and quality under control from planning all the way to production.",
      },
      {
        title: "Deep industry know-how",
        body: "FinTech, Healthcare, Logistics and the public sector — we know the regulations and the real-world limits from day one.",
      },
      {
        title: "Global scale, local care",
        body: "Distributed teams across time zones let you scale fast without slowing delivery or hurting performance.",
      },
      {
        title: "Secure by design",
        body: "Security is built into design, development and deployment — so your systems stay protected as they grow.",
      },
    ],
    certsEyebrow: "Certified & partnered",
    certsTitle: "Independently verified. Seriously secure.",
    certs: [
      { name: "ISO 27001", detail: "Information Security Management" },
      { name: "SOC 2 Type II", detail: "Security, Availability, Confidentiality" },
      { name: "AWS Partner", detail: "Advanced Consulting Partner" },
      { name: "Microsoft", detail: "Digital & App Innovation" },
      { name: "Google Cloud", detail: "Premier Partner Ecosystem" },
      { name: "Forbes", detail: "Technology Council Member" },
    ],
    faqEyebrow: "FAQ",
    faqTitle: "Questions, answered.",
    faq: [
      {
        q: "What should I look for in a technology partner for custom software?",
        a: "Look for proven delivery at your scale, security built into the process (we hold ISO 27001 and SOC 2 Type II), engineers who have shipped to production, and a clear engagement model. We offer dedicated teams, offshore development centres, fixed-price projects and hybrid models.",
      },
      {
        q: "How can AI make my operations more efficient?",
        a: "AI removes repetitive work, speeds up decisions and spots patterns people miss. We start with a focused proof of concept on one high-value workflow, measure the impact, then scale what works into production.",
      },
      {
        q: "What is cloud migration, and why should I consider it?",
        a: "Cloud migration moves your applications and data from on-premise servers to platforms like AWS, Azure or Google Cloud. It usually means better scalability, resilience and cost control — and it is the foundation for most modern AI work.",
      },
      {
        q: "How long does a cloud migration take?",
        a: "It depends on the size and complexity of your estate. A focused workload can move in weeks; a full enterprise migration is planned in phases over several months. We give you a clear roadmap and timeline after the assessment.",
      },
      {
        q: "How does migrating to the cloud affect data security?",
        a: "Done properly, it improves it. We design encryption, identity and access control, network isolation, monitoring and compliance in from the start, and keep them enforced as your environment grows.",
      },
      {
        q: "Do you work with companies in the GCC, US and Europe?",
        a: "Yes. Our four delivery hubs support clients across the Middle East, North America and Europe, with overlapping working hours in each region.",
      },
    ],
  },
  cta: {
    eyebrow: "Ready when you are",
    title: "Let's build together.",
    body: "Tell us what you're building — or what keeps you up at night. A senior engineer will reply within one business day.",
    button: "Start a project",
    orEmail: "or write to us at",
  },
  footer: {
    menu: "Menu",
    services: "Services",
    company: "Company",
    legal: "Legal",
    privacy: "Privacy Policy",
    terms: "Terms of Service",
    cookies: "Cookie Policy",
    rights: "All rights reserved.",
    blurb: "AI, cloud and software — engineered to protect.",
  },
  contactInfo: {
    email: "[EMAIL — e.g. hello@yourdomain.com]",
    phone: "[PHONE NUMBER]",
    offices: ["[OFFICE 1 — city, country]", "[OFFICE 2 — city, country]"],
  },
  servicesPage: {
    eyebrow: "Services",
    title: "Everything you need to build, run and protect.",
    intro:
      "Five connected disciplines, one accountable team. Start with one — most clients end up using three.",
    capabilities: "Capabilities",
    approachEyebrow: "How we work",
    approachTitle: "From first call to fully protected.",
    approach: [
      { title: "Discover", body: "Workshops and audits to understand your goals, systems, risks and constraints." },
      { title: "Design", body: "Architecture, roadmap and a clear plan — with security and compliance built in." },
      { title: "Build", body: "Short delivery cycles, working software every sprint, full transparency." },
      { title: "Protect & scale", body: "Monitoring, support and continuous improvement after go-live." },
    ],
    related: "Related services",
    engagementEyebrow: "Engagement models",
    engagementTitle: "Work with us the way that suits you.",
    engagement: [
      { title: "Dedicated team", body: "A full team that works as an extension of yours." },
      { title: "Offshore development centre", body: "Your own long-term engineering hub, run by us." },
      { title: "Fixed-price project", body: "Clear scope, fixed budget, guaranteed delivery." },
      { title: "Hybrid delivery", body: "Onsite and remote engineers, mixed to fit your project." },
    ],
  },
  serviceDetails: {
    "ai-automation": {
      name: "AI Automation",
      short: "Automate the work that slows your teams down.",
      intro:
        "We design and build AI that takes over repetitive tasks, speeds up decisions and plugs straight into the systems you already use — from a quick proof of concept to production at scale.",
      capabilities: [
        "AI PoC & MVP development",
        "AI software development",
        "Intelligent workflow automation",
        "AI assistants & agents",
        "Document & data extraction",
        "Integration with ERP, CRM & legacy systems",
      ],
      outcomes: ["Less manual work", "Faster decisions", "Proven ROI before you scale"],
    },
    "ai-data": {
      name: "AI & Data",
      short: "Turn your data into decisions — and models into products.",
      intro:
        "Reliable data foundations, machine learning that ships, and the MLOps to keep it running. We make your data trustworthy, useful and ready for AI.",
      capabilities: [
        "Machine learning & MLOps",
        "Data science & analytics",
        "Data engineering & integration",
        "Data governance & BI",
        "Model monitoring & retraining",
        "Real-time data pipelines",
      ],
      outcomes: ["Trusted, governed data", "Models in production", "Clear dashboards for leaders"],
    },
    "cloud-devops": {
      name: "Cloud & DevOps",
      short: "Secure, scalable cloud — without the surprise bills.",
      intro:
        "Strategy, migration and day-to-day operations across AWS, Azure and Google Cloud. We modernise your infrastructure, automate delivery and keep costs under control.",
      capabilities: [
        "Cloud strategy & architecture",
        "Cloud migration",
        "Infrastructure modernisation",
        "Kubernetes & CloudOps / DevOps",
        "Managed cloud & 24/7 support",
        "Cloud cost optimisation (FinOps)",
        "Multi-cloud security & compliance",
      ],
      outcomes: ["Less downtime", "Faster releases", "Lower cloud spend"],
    },
    "app-development": {
      name: "App Development",
      short: "Web, mobile and SaaS products people love to use.",
      intro:
        "Product design and engineering for reliable digital products — built for fast growth, smooth performance and great user experience on every device.",
      capabilities: [
        "Web & mobile apps",
        "UX/UI & product design",
        "SaaS development",
        "Application modernisation",
        "QA automation & continuous delivery",
        "Support & maintenance (L1–L3)",
      ],
      outcomes: ["Faster time to market", "Better user experience", "Code that scales"],
    },
    cybersecurity: {
      name: "Cybersecurity",
      short: "Find the risks early. Stop the attacks fast.",
      intro:
        "Practical cybersecurity that detects threats early, hardens your defences and keeps you compliant as you grow — backed by our own ISO 27001 and SOC 2 Type II certifications.",
      capabilities: [
        "Cybersecurity consulting & risk assessment",
        "Application security & penetration testing",
        "Cloud security",
        "Red teaming & adversary simulation",
        "Threat detection & 24/7 response",
        "Compliance & governance",
      ],
      outcomes: ["Fewer vulnerabilities", "Faster incident response", "Audit-ready compliance"],
    },
  } satisfies Record<ServiceSlug, unknown>,
  workPage: {
    eyebrow: "Work",
    title: "Selected work.",
    intro: "Real projects for real clients. Full case studies are on the way.",
    placeholderNote: "[Case study details to be added]",
    cases: [
      { industry: "FinTech", service: "Cybersecurity", title: "[Client name] — [project headline]" },
      { industry: "Healthcare", service: "AI & Data", title: "[Client name] — [project headline]" },
      { industry: "Logistics", service: "Cloud & DevOps", title: "[Client name] — [project headline]" },
      { industry: "Public sector", service: "App Development", title: "[Client name] — [project headline]" },
    ],
  },
  insightsPage: {
    eyebrow: "Insights",
    title: "Ideas from the forge.",
    intro: "Practical thinking on AI, cloud and security from our engineers. First articles are coming soon.",
    soon: "Coming soon",
    topics: [
      { tag: "AI", title: "From pilot to production: why most AI projects stall" },
      { tag: "Cloud", title: "A practical cloud migration checklist for regulated industries" },
      { tag: "Security", title: "Zero trust, explained without the buzzwords" },
    ],
  },
  aboutPage: {
    eyebrow: "About Talos",
    title: "Named after a guardian.",
    story: [
      "In Greek myth, Talos was a giant of bronze — the first intelligent machine, built to protect the island of Crete. He never slept, never stopped watching, and never let an attacker through.",
      "That is the standard we hold ourselves to. For more than 17 years, our 800+ engineers and specialists have built AI, cloud and software systems for organisations that can't afford to fail — and kept them protected long after launch.",
    ],
    valuesEyebrow: "What we stand for",
    values: [
      { title: "Bold", body: "We take on hard problems and say clearly what we think." },
      { title: "Trustworthy", body: "We protect your systems, your data and your reputation like our own." },
      { title: "Forward-looking", body: "We bring proven new technology to work — not hype." },
      { title: "Human", body: "Real people, easy to reach, who care about your outcome." },
    ],
    hubsEyebrow: "Global delivery",
    hubsTitle: "Four hubs. Around the clock.",
    hubs: ["[HUB 1 — city]", "[HUB 2 — city]", "[HUB 3 — city]", "[HUB 4 — city]"],
  },
  careersPage: {
    eyebrow: "Careers",
    title: "Build things that matter. Protect what counts.",
    intro:
      "Join 800+ engineers and specialists working on AI, cloud and security for clients across the GCC, North America and Europe.",
    perksTitle: "Why people join Talos",
    perks: [
      { title: "Real production work", body: "Ship systems that thousands of people rely on." },
      { title: "Learn from the best", body: "Certifications, mentoring and time to grow." },
      { title: "Global teams", body: "Work across four hubs and many cultures." },
      { title: "Flexible working", body: "Hybrid and remote options for most roles." },
    ],
    rolesTitle: "Open roles",
    rolesEmpty: "We're always looking for great people. Send your CV and the role you're interested in to",
    careersEmail: "[CAREERS EMAIL]",
  },
  contactPage: {
    eyebrow: "Contact",
    title: "Let's talk.",
    intro: "Tell us about your project. A senior engineer will reply within one business day.",
    details: "Contact details",
    form: {
      firstName: "First name",
      lastName: "Last name",
      email: "Work email",
      company: "Company",
      phone: "Phone (optional)",
      service: "What do you need help with?",
      servicePlaceholder: "Choose a service",
      other: "Something else",
      message: "Tell us about your project",
      consent: "I agree to Talos storing my details to respond to this enquiry.",
      submit: "Send message",
      sending: "Sending…",
      success: "Thank you — we'll be in touch within one business day.",
      error: "Something went wrong. Please try again or email us directly.",
      required: "Required",
    },
  },
  notFound: {
    title: "This page slipped past the guardian.",
    back: "Back to home",
  },
};

export default en;
export type Dict = typeof en;
