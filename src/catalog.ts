export const categories = [
  "Full-Stack Apps",
  "Android Apps",
  "iOS Apps",
  "Custom Web Services",
  "E-commerce",
  "LMS",
  "Websites & UI",
  "Tools & Automation",
] as const;

export type Category = (typeof categories)[number];

export type CatalogItem = {
  title: string;
  tagline: string;
  description: string;
  categories: Category[];
  stack: string[];
  repo?: string;
  live?: string;
  download?: string;
  caseStudy?: string;
  note?: string;
};

const gh = (name: string) => `https://github.com/lakhans7/${name}`;

export const catalog: CatalogItem[] = [
  {
    title: "Lead Management System",
    tagline: "Event-driven CRM",
    description:
      "Replayable lead pipeline: PostgreSQL as business truth, Kafka as the durable boundary, transactional outbox + inbox so slow consumers never block routing.",
    categories: ["Full-Stack Apps", "Custom Web Services"],
    stack: ["Go", "Kafka", "PostgreSQL", "MongoDB", "TimescaleDB", "Next.js"],
    repo: gh("LeadManagementSystem"),
    caseStudy: "/projects/lead-management-system",
  },
  {
    title: "Fiverr Seller Hub",
    tagline: "AI-assisted seller SaaS",
    description:
      "Dashboard, inbox, orders and analytics for Fiverr sellers, with an 8-stage AI safety pipeline that only ever produces drafts. Go API + background worker.",
    categories: ["Full-Stack Apps", "Custom Web Services"],
    stack: ["Go", "PostgreSQL", "Redis", "HTML/JS", "Docker"],
    repo: gh("FiverAutomation"),
    caseStudy: "/projects/fiverr-seller-hub",
  },
  {
    title: "5pctclub",
    tagline: "AI-engineering learning platform",
    description:
      "Courses, lessons, practice challenges, an AI mentor and an admin console with audited content workflow. Hook-first content enforced by schema.",
    categories: ["Full-Stack Apps", "LMS"],
    stack: ["Next.js", "Prisma", "PostgreSQL", "Auth.js", "TypeScript"],
    repo: gh("5pctclub"),
    caseStudy: "/projects/5pctclub",
  },
  {
    title: "Stepper",
    tagline: "Offline-first steps tracker",
    description:
      "Reads real data from Apple Health and Health Connect, stores it locally in SQLite, home-screen widgets on both platforms. Every stat is a pure, tested function.",
    categories: ["Android Apps", "iOS Apps"],
    stack: ["React Native", "TypeScript", "HealthKit", "Health Connect", "SQLite"],
    repo: gh("Stepper"),
    download: "https://github.com/lakhans7/Stepper/releases/tag/v1.0.0",
    caseStudy: "/projects/stepper",
  },
  {
    title: "Fokus",
    tagline: "Minimal launcher for focus",
    description:
      "A distraction-free Android home launcher with focus sessions, break overlays and curated presets, backed by a small FastAPI service.",
    categories: ["Android Apps", "Full-Stack Apps"],
    stack: ["Expo", "React Native", "FastAPI", "MongoDB"],
    repo: gh("MinimalHome"),
    download: "https://github.com/lakhans7/MinimalHome/releases/tag/v1.0.0",
  },
  {
    title: "ResumeBlue",
    tagline: "Resume builder",
    description:
      "Template-driven resume builder with live preview, photo upload, accounts and an Express + SQLite API.",
    categories: ["Full-Stack Apps"],
    stack: ["React", "Vite", "Tailwind", "Express", "SQLite"],
    repo: gh("movieBooking"),
  },
  {
    title: "Minimal Essentials",
    tagline: "Self-hosted storefront",
    description:
      "Shopify replacement for a D2C brand: catalogue, cart, Razorpay checkout with server-side signature verification, accounts, admin and order tracking.",
    categories: ["E-commerce", "Full-Stack Apps"],
    stack: ["Next.js", "Prisma", "PostgreSQL", "Razorpay"],
    note: "Client project — source private",
  },
  {
    title: "Raat — product page",
    tagline: "Fashion product landing page",
    description:
      "Single-product page for a lingerie label: gallery, variant picker and bag flow, built as a fast static page.",
    categories: ["E-commerce", "Websites & UI"],
    stack: ["HTML", "CSS", "JavaScript"],
    repo: gh("SinglePageWebsite"),
    live: "https://single-page-website-smoky.vercel.app",
    note: "Client work",
  },
  {
    title: "Distributed Job Platform",
    tagline: "Reliable background jobs",
    description:
      "HTTP API accepts jobs; workers run them with retries, timeouts and priorities, surviving crashes, duplicate submissions and broker outages.",
    categories: ["Custom Web Services"],
    stack: ["Go", "PostgreSQL", "Kafka", "Redis", "Docker"],
    repo: gh("NeoSoftProject"),
  },
  {
    title: "Multi-tenant RBAC",
    tagline: "Tenant-scoped auth service",
    description:
      "Tenant sign-up, tenant-scoped login with JWT + refresh tokens, and role/permission based access control.",
    categories: ["Custom Web Services"],
    stack: ["Go", "PostgreSQL", "pgx", "JWT"],
    repo: gh("rbacMultiTenant"),
  },
  {
    title: "Seller KYC / KYB",
    tagline: "Automated verification",
    description:
      "Verifies PAN, GSTIN, Udyam, IEC and Aadhaar (DigiLocker) for new sellers and auto-decides approve / reject / manual review.",
    categories: ["Custom Web Services"],
    stack: ["Go", "stdlib only"],
    repo: gh("verifiedPOC"),
  },
  {
    title: "Order Management Service",
    tagline: "Stock order API",
    description: "Create, view, modify and cancel stock orders through a small, tested Go service.",
    categories: ["Custom Web Services"],
    stack: ["Go"],
    repo: gh("mockPracticeShuru"),
  },
  {
    title: "Laxar 3D Portfolio",
    tagline: "Animated developer site",
    description: "Motion-heavy personal site with section transitions and 3D-styled elements.",
    categories: ["Websites & UI"],
    stack: ["React", "Vite", "Framer Motion", "Tailwind"],
    repo: gh("laxar-3d-portfolio"),
    live: "https://laxar-3d-portfolio.vercel.app",
  },
  {
    title: "ORBIT",
    tagline: "3D scroll showcase",
    description: "Scroll-driven Three.js product story with smooth scrolling and GSAP timelines.",
    categories: ["Websites & UI"],
    stack: ["Three.js", "GSAP", "Lenis", "TypeScript"],
    repo: gh("lumen-showcase"),
    live: "https://lumen-showcase-five.vercel.app",
  },
  {
    title: "Coverflow Carousel",
    tagline: "UI component",
    description: "A reusable 3D coverflow carousel component with keyboard and touch support.",
    categories: ["Websites & UI"],
    stack: ["Next.js", "React", "Tailwind"],
    repo: gh("coverflow-carousel-demo"),
    live: "https://coverflow-carousel-demo.vercel.app",
  },
  {
    title: "Udemy Autoplay",
    tagline: "macOS automation script",
    description:
      "JXA script that drives an open Safari tab: resumes paused lectures and advances to the next one.",
    categories: ["Tools & Automation"],
    stack: ["JavaScript for Automation", "AppleScript"],
    repo: gh("udemy-autoplay"),
  },
];
