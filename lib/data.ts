export const profile = {
  name: "Akhmad Dani Munif",
  title: "Principal Engineer",
  summary:
    "Principal Engineer with ~5 years of software engineering experience across fintech, trading infrastructure, and technology products. Specialized in Go microservices, transaction workflows, databases, messaging, and engineering quality. Recently expanded from hands-on backend delivery to cross-service technical reviews, standards compliance, reliability, and architectural consistency. AI-native practitioner who uses AI-assisted engineering critically for implementation, codebase analysis, debugging, and review.",
  location: "Jakarta, Indonesia",
  phone: "+62 85172220597",
  email: "danimu.inbox@gmail.com",
  github: "github.com/gaisuke",
  wakatime: "wakatime.com/@gaisuke",
  medium: "medium.com/@danimunf",
  resumeUrl: "/Akhmad-Dani-Munif-Resume.pdf",
};

export type Experience = {
  company: string;
  industry: string;
  location: string;
  title: string;
  type: string;
  period: string;
  summary: string;
  bullets: string[];
  stack: string[];
  links?: { label: string; url: string }[];
};

export const experiences: Experience[] = [
  {
    company: "Bank Rakyat Indonesia",
    industry: "State-Owned Bank",
    location: "Jakarta, Indonesia",
    title: "Principal Engineer",
    type: "Contract",
    period: "Aug 2026 – Present",
    summary:
      "Conduct technical audits and cross-service reviews of investment-domain microservices to improve reliability, standards compliance, and architectural consistency.",
    bullets: [
      "Conduct technical audits of investment-domain microservices, reviewing implementation against engineering standards and identifying gaps in reliability, configuration, and maintainability.",
      "Review Go service architecture and runtime practices, including Redis, database and HTTP connection pooling, timeout controls, resource management, and integration patterns.",
      "Provide technical review findings and actionable recommendations to improve consistency and production readiness across services.",
      "Use AI-assisted codebase exploration and analysis to accelerate reviews while independently validating findings against source code and engineering guidelines.",
    ],
    stack: [],
  },
  {
    company: "Bank Rakyat Indonesia",
    industry: "State-Owned Bank",
    location: "Jakarta, Indonesia",
    title: "Backend / Software Engineer",
    type: "Contract",
    period: "Jun 2025 – Aug 2026",
    summary:
      "Developed Go-based microservices for BRImo investment products, including time deposits and customer securities-funding account (RDN) workflows.",
    bullets: [
      "Developed Go-based microservices for BRImo investment products, including time deposits and customer securities-funding account (RDN) workflows.",
      "Implemented and enhanced deposit opening, renewal, closing, overbooking, payments, investment dashboards, and RDN top-up/withdrawal flows.",
      "Integrated services with enterprise service bus (ESB/MSR), REST APIs, Kafka notifications, Redis, and relational databases; troubleshooted distributed transaction and integration issues.",
      "Collaborated with mobile engineers, QA, product managers, and backend peers through implementation, pull-request review, testing, and delivery.",
    ],
    stack: ["Go", "MySQL", "PostgreSQL", "Redis", "Kafka", "RabbitMQ", "REST", "ESB/MSR", "OpenShift", "GitLab CI/CD", "Dynatrace"],
  },
  {
    company: "Rakamin",
    industry: "EdTech",
    location: "Jakarta, Indonesia (Remote)",
    title: "Learning Mentor & Assistant Tutor — Programming/Software Development",
    type: "Freelance",
    period: "Aug 2023 – Jun 2025",
    summary:
      "Mentored 50+ students across Indonesia in software development and industry best practices, acting as a class advisor while teaching backend and frontend technologies.",
    bullets: [
      "Mentored 50+ students across Indonesia in software development and industry best practices.",
      "Acted as class advisor, supporting grading, attendance tracking, and project guidance across multiple cohorts.",
      "Taught backend and frontend technologies, guiding students through hands-on projects and code reviews.",
    ],
    stack: [
      "Java", "Node.js", "Express", "Spring Boot", "PostgreSQL", "MySQL", "React.js", "Next.js", "HTML", "CSS", "Tailwind", "Docker", "Nginx",
    ],
    links: [
      {
        label: "Watch a sample lecture",
        url: "https://drive.google.com/file/d/1JrpYzyknJBEonEAuklmLFTXO3viUT0_h/view?usp=sharing",
      },
    ],
  },
  {
    company: "Moonlay Technologies",
    industry: "Centralized Trading Platform",
    location: "Jakarta, Indonesia",
    title: "Software Engineer",
    type: "Contract",
    period: "Dec 2024 – Mar 2025",
    summary:
      "Built Go backend services for securities lending and borrowing workflows on an enterprise trading platform.",
    bullets: [
      "Built Go backend services for securities lending and borrowing workflows on an enterprise trading platform.",
      "Delivered frontend features with React and TypeScript; collaborated on secure, maintainable services and interfaces.",
    ],
    stack: ["Go", "PostgreSQL", "React", "TypeScript", "Shadcn/UI", "Keycloak", "Docker", "OKD"],
  },
  {
    company: "eFishery",
    industry: "Aquaculture Tech",
    location: "Bandung, Indonesia (Remote)",
    title: "Software Engineer",
    type: "Full Time",
    period: "Jun 2022 – Oct 2024",
    summary:
      "Led backend and frontend development for internal dashboards, promotional campaign tooling, and referral/reward systems.",
    bullets: [
      "Led development of an internal dashboard and CSV bulk-processing services for nationwide promotional campaign creation, including chunked/concurrent processing and failed-row reporting.",
      "Delivered referral onboarding, tracking and promotional reward integration using Go and asynchronous RabbitMQ messaging.",
      "Built internal web applications and API integrations across Go, React, Next.js, and TypeScript.",
    ],
    stack: ["Go", "PostgreSQL", "Redis", "RabbitMQ", "React", "Next.js", "TypeScript", "Docker"],
  },
  {
    company: "Sunartha Putra Mandiri",
    industry: "IT Consultant",
    location: "Remote",
    title: "Frontend Web Developer",
    type: "Freelance",
    period: "Oct 2021 – Jun 2022",
    summary: "Developed responsive React/TypeScript features and backend API integrations for an enterprise ERP application.",
    bullets: [],
    stack: [],
  },
  {
    company: "MatchKerja",
    industry: "All-in-One Career Services",
    location: "Remote",
    title: "Frontend Web Developer",
    type: "Freelance",
    period: "Feb 2021 – Aug 2021",
    summary: "Rebuilt legacy UI into reusable React components and integrated application APIs.",
    bullets: [],
    stack: [],
  },
];

export const skills = [
  {
    category: "Backend & Architecture",
    items: ["Go", "REST APIs", "Microservices", "Event-Driven Systems", "Reliability Reviews", "Connection Pooling", "SQL Optimization"],
  },
  {
    category: "Data & Messaging",
    items: ["PostgreSQL", "MySQL", "Redis", "Kafka", "RabbitMQ"],
  },
  {
    category: "Frontend",
    items: ["React", "Next.js", "TypeScript"],
  },
  {
    category: "Platform",
    items: ["Docker", "OpenShift/OKD", "GitLab CI/CD", "Keycloak", "Observability"],
  },
  {
    category: "AI",
    items: ["RAG", "AI-Assisted Development", "Context Engineering"],
  },
];

export const aiNative = [
  {
    title: "AI-Assisted Development",
    description:
      "Daily use of AI throughout software implementation, debugging, refactoring, code review, documentation, and technical research.",
  },
  {
    title: "Context Engineering",
    description:
      "Structuring relevant codebase, requirements, architecture, and technical context to improve AI-assisted engineering output.",
  },
  {
    title: "LLM Routing",
    description:
      "Understanding task-based routing between higher-capability and lower-cost models based on complexity, latency, and cost considerations.",
  },
  {
    title: "Guardrails",
    description:
      "Understanding mechanisms for constraining and validating AI behavior and outputs within application workflows.",
  },
  {
    title: "Circuit Breakers & Reliability",
    description:
      "Understanding failure-handling patterns for AI/LLM dependencies, including fallback and circuit-breaker approaches.",
  },
  {
    title: "AI Engineering Trade-offs",
    description:
      "Familiar with balancing model capability, cost, latency, reliability, and output quality when incorporating AI into application systems.",
  },
  {
    title: "AI-Augmented Code Review",
    description:
      "Using AI to analyze unfamiliar codebases, identify potential issues, validate implementation approaches, and accelerate engineering feedback loops.",
  },
];

export const education = {
  school: "Universitas Jember",
  degree: "B.Sc. in Computer Science (Information Systems)",
  location: "Jember, Indonesia",
  period: "Jan 2022",
  details: [
    "GPA 3.58/4.00 · Bidikmisi Scholar (2016–2020)",
    "Programming mentor / teaching assistant for junior students (2017–2019)",
  ],
};

export const credentials = {
  certifications: [
    { name: "eFishery Academy — Software Engineer Golang", issuer: "eFishery", date: "Jun 2022" },
    { name: "Problem Solving Basic", issuer: "HackerRank", date: "Mar 2022" },
    { name: "Online Front-End Coding Training", issuer: "Progate Indonesia", date: "Nov 2020" },
  ],
  languages: ["Bahasa Indonesia (native)", "English (fluent)"],
  aiEngineering: [
    "LLM Applications",
    "AI-Assisted Software Development",
    "Context Engineering",
    "LLM Routing",
    "Guardrails",
    "Circuit Breakers",
    "AI-Augmented Code Review",
  ],
};

export const projects = [
  {
    name: "JobFit",
    subtitle: "AI-Powered Job Matching Platform",
    description:
      "AI-powered job matching platform that reads your resume, searches live employer job boards (Greenhouse, Lever, Ashby, Jobicy, Remotive, Kalibrr), explains every fit score with transparent criteria (reasons and gaps), and supports assisted applying. Led backend and infrastructure architecture across the Go HTTP API, real-time SSE streaming, multi-model LLM fallback chain, caching, and security guardrails.",
    url: "https://jobfit.works",
    stack: ["Go", "REST API", "SSE Streaming", "PostgreSQL", "LLM Routing", "OCR", "Next.js", "TypeScript", "Tailwind CSS"],
  },
  {
    name: "ProfX",
    subtitle: "AI-Powered Job Screening Evaluator",
    description:
      "Open-source AI application for evaluating candidate fit against roles using resumes and supporting documents, incorporating retrieval-augmented generation (RAG).",
    url: "https://github.com/gaisuke/profx",
    stack: ["Go", "REST API", "RAG", "AI Integration", "OCR", "Vector DB"],
  },
];

export const reflections = [
  {
    title: "Saya Baru Sadar: Ini Bukan Capek Biasa",
    description: "Beberapa sprint terakhir, pace development di tim saya lagi kencang-kencangnya.",
    date: "Apr 1, 2026",
    url: "https://medium.com/@danimunf/saya-baru-sadar-ini-bukan-capek-biasa-ccb069f32659",
  },
  {
    title: "Mendelegasikan Pekerjaan Bukanlah Tanda Kelemahan",
    description: "Tulisan kali ini mungkin tidak terlalu eksplisit tentang engineering atau software development.",
    date: "Mar 28, 2026",
    url: "https://medium.com/@danimunf/mendelegasikan-pekerjaan-bukanlah-tanda-kelemahan-54a6cafe18c4",
  },
  {
    title: "Best Practices Itu Panduan, Bukan Kitab Suci",
    description: "Ada satu fase dalam hidup saya sebagai software engineer di mana saya mulai sangat peduli dengan sesuatu yang disebut best practices.",
    date: "Mar 24, 2026",
    url: "https://medium.com/@danimunf/best-practices-itu-panduan-bukan-kitab-suci-73fde82236dd",
  },
  {
    title: "Nulis yang Penting? Yang Penting Nulis",
    description: "Sebuah refleksi tentang kenapa menulis itu tetap penting, meski terasa sulit untuk memulai.",
    date: "Mar 18, 2024",
    url: "https://medium.com/@danimunf/nulis-yang-penting-yang-penting-nulis-e2c1f734aad4",
  },
  {
    title: "What I Know About Him from Injury Time",
    description: "A reflection written in the nick of time — on people, moments, and what lingers after.",
    date: "Apr 13, 2023",
    url: "https://medium.com/@danimunf/what-i-know-about-him-from-injury-time-90b4589be1df",
  },
  {
    title: "Lessons from Moments of Uncertainty",
    description: "I thought I lost them, for a second…",
    date: "Apr 12, 2023",
    url: "https://medium.com/@danimunf/lessons-from-moments-of-uncertainty-f15f8ef41629",
  },
  {
    title: "Belum Cukup Sempurna, Masih Banyak Salah",
    description: "Entah darimana saya harus memulai tulisan ini.",
    date: "Apr 10, 2023",
    url: "https://medium.com/@danimunf/belum-cukup-sempurna-masih-banyak-salah-f97deb305e02",
  },
  {
    title: "The Struggle of Self-Doubt and Perfectionism in Writing",
    description: "On the invisible barriers that keep writers from hitting publish.",
    date: "Apr 9, 2023",
    url: "https://medium.com/@danimunf/the-struggle-of-self-doubt-and-perfectionism-in-writing-f81a613545a8",
  },
  {
    title: "Tak Kenal, Maka Kenalan",
    description: "Sebuah refleksi 6 bulan merantau (pertama kali) ke Bandung.",
    date: "Apr 8, 2023",
    url: "https://medium.com/@danimunf/tak-kenal-maka-kenalan-a457d458172a",
  },
  {
    title: "Asynchronous Communication in a Nutshell",
    description: "As a new eFisherian, I'm grateful for the privilege of async communication and remote work.",
    date: "Apr 5, 2023",
    url: "https://medium.com/@danimunf/asynchronous-communication-in-a-nutshell-7971546e511",
  },
];
