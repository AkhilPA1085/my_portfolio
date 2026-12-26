export const profile = {
  name: "Akhil P A",
  role: "Frontend Software Engineer",
  location: "Pune, India",
  email: "akhilpunchayilalakkat@gmail.com",
  github: "https://github.com/AkhilPA1085",
  linkedin: "https://www.linkedin.com/in/akhilpunchayilalakkat/",
  experience: "4.7 years",
  summary: "I build production-grade web applications for payments and commerce, combining thoughtful frontend architecture with an expanding understanding of backend systems.",
  // Set NEXT_PUBLIC_SITE_URL to your Vercel URL for canonical links and the sitemap.
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "",
};

export const experience = [
  {
    company: "Pine Labs",
    role: "Software Engineer",
    duration: "Sep 2025 — Present",
    location: "Pune, India",
    description: "Building merchant-facing payment products and contributing to platform modernization.",
    highlights: [
      "Own configuration-driven capture, multi-capture, void, refund and reversal workflows.",
      "Delivered bulk pay-by-link creation for up to 500 CSV records per upload, with validation, job polling and failure recovery.",
      "Implemented English and Arabic RTL localization across 90+ UI components.",
      "Reviewed 20+ frontend pull requests and mentored junior engineers on architecture and component reuse.",
      "Contribute to Java/Spring Boot modernization, including Oracle-to-PostgreSQL migration work.",
    ],
    stack: ["React", "TypeScript", "Redux Toolkit", "REST APIs", "Java", "Spring Boot"],
  },
  {
    company: "FinFirm Solutions · Pine Labs",
    role: "Software Engineer (Consultant)",
    duration: "Jan 2025 — Sep 2025",
    location: "Calicut, India",
    description: "Worked on the Pine Labs merchant portal before transitioning to direct employment.",
    highlights: [
      "Designed shared date-picker, filtering and table components adopted across 20+ merchant portal modules.",
      "Built custom role creation, permissions and user onboarding workflows integrated with REST APIs and Redux.",
    ],
    stack: ["React", "TypeScript", "Redux Toolkit", "MUI", "RBAC"],
  },
  {
    company: "TADA Kids",
    role: "Software Developer",
    duration: "Mar 2023 — Jan 2025",
    location: "Calicut, India",
    description: "Delivered commerce experiences spanning personalization, checkout and order management.",
    highlights: [
      "Developed product personalization, checkout, account management and order-tracking features.",
      "Improved page load performance by approximately 25%.",
      "Used TanStack Query for server-state management, Microsoft Clarity for UX insights, and React Testing Library/Vitest for tests.",
    ],
    stack: ["Next.js", "React", "TypeScript", "TanStack Query", "Redux Toolkit"],
  },
  {
    company: "Araigen Innovations",
    role: "Software Developer",
    duration: "Mar 2022 — Mar 2023",
    location: "Calicut, India",
    description: "Developed responsive websites and custom WordPress themes.",
    highlights: [
      "Built cross-browser interfaces and custom themes with JavaScript, HTML, CSS, jQuery and Bootstrap.",
    ],
    stack: ["JavaScript", "HTML", "CSS", "WordPress", "Bootstrap"],
  },
] as const;

export type Project = {
  slug: string;
  title: string;
  organization: string;
  type: string;
  description: string;
  result: string;
  visual: "payments" | "bulk" | "access" | "commerce";
  stack: string[];
  context: string;
  approach: { title: string; description: string }[];
  outcome: string[];
  repository?: string;
};

export const projects: Project[] = [
  {
    slug: "merchant-payment-operations",
    title: "Merchant payment operations",
    organization: "Pine Labs",
    type: "Production · Fintech",
    description: "Configuration-driven transaction workflows that help merchants capture, refund, void and reverse payments.",
    result: "Multi-tenant payment workflows",
    visual: "payments",
    stack: ["React", "TypeScript", "Redux Toolkit", "REST APIs"],
    context: "Payment operations involve multiple transaction actions, permission-dependent interfaces and failure states. I work on the React/TypeScript merchant experience, making these workflows consistent and understandable within a multi-tenant platform.",
    approach: [
      { title: "Configuration-driven behavior", description: "Build transaction actions for capture, multi-capture, void, refund and reversal using runtime configuration and business rules." },
      { title: "Resilient interaction states", description: "Handle loading, validation, success and failure states explicitly, so users receive clear feedback throughout a payment operation." },
      { title: "Localization at scale", description: "Implement English and Arabic support with right-to-left layouts across reusable interface components." },
    ],
    outcome: ["Delivered merchant-facing payment operations.", "Implemented English and Arabic RTL across 90+ UI components.", "Collaborated with backend teams on API contracts and reviewed frontend pull requests."],
  },
  {
    slug: "bulk-payment-link-generator",
    title: "Bulk payment link generator",
    organization: "Personal engineering project",
    type: "Personal · Backend",
    description: "A fault-tolerant asynchronous backend for CSV uploads, background jobs, retry logic and per-record reporting.",
    result: "Idempotent asynchronous processing",
    visual: "bulk",
    stack: ["Node.js", "TypeScript", "Express", "PostgreSQL", "Prisma", "Redis", "BullMQ"],
    context: "Inspired by the operational challenges of high-volume merchant workflows, I built a standalone backend to explore asynchronous processing, failure isolation and safe retries. The service accepts CSV files and produces payment-link records asynchronously.",
    approach: [
      { title: "Asynchronous job processing", description: "Use BullMQ and Redis workers to process configurable batches of records without blocking API requests, with three configurable attempts and exponential backoff." },
      { title: "Consistency and idempotency", description: "Model bulk jobs, payment links and failed records with Prisma and PostgreSQL. Use transactions and unique idempotency constraints to prevent duplicate links on retries." },
      { title: "Observability through APIs", description: "Expose upload, job status, paginated results, failed rows and public link lookup through REST endpoints. Use secure 256-bit link tokens." },
    ],
    outcome: ["Validated end-to-end with a 101-record CSV to exercise the batch boundary.", "Isolated row-level failures so valid rows can succeed independently.", "Created a GitHub repository demonstrating backend architecture and asynchronous processing."],
    repository: "https://github.com/AkhilPA1085/bulk-paylink-generator-backend",
  },
  {
    slug: "merchant-admin-platform",
    title: "Merchant admin platform",
    organization: "FinFirm Solutions · Pine Labs",
    type: "Production · Frontend architecture",
    description: "Shared UI foundations and fine-grained role-based experiences for a multi-tenant merchant console.",
    result: "20+ modules use shared components",
    visual: "access",
    stack: ["React", "TypeScript", "MUI", "Redux Toolkit", "RBAC"],
    context: "Merchant administrators need to onboard users, define permissions and manage access to pages and actions. The console also needs consistent interaction patterns across its many modules.",
    approach: [
      { title: "Reusable component architecture", description: "Design shared date-picker, filtering and table components that can be reused across merchant modules." },
      { title: "Role and permission management", description: "Build role creation and user onboarding flows with page-level and action-level permissions." },
      { title: "Frontend access control", description: "Store the permissions returned by the API in Redux and use them to determine visible routes and actions. Server-side authorization remains a backend responsibility." },
    ],
    outcome: ["Shared components adopted across 20+ portal modules.", "Delivered permission-driven interfaces and custom role management.", "Reduced duplicated implementation through reusable patterns."],
  },
  {
    slug: "commerce-experience",
    title: "Personalized commerce experience",
    organization: "TADA Kids",
    type: "Production · E-commerce",
    description: "Responsive shopping experiences for product personalization, checkout, customer accounts and order tracking.",
    result: "~25% page load improvement",
    visual: "commerce",
    stack: ["Next.js", "React", "TypeScript", "TanStack Query", "Redux Toolkit"],
    context: "Commerce journeys involve complex product options and changing server state, while the interface must remain responsive and intuitive. My work covered the product-to-order customer journey.",
    approach: [
      { title: "Customer journeys", description: "Build personalization, checkout, account management and order-tracking interfaces using Next.js and React." },
      { title: "State and performance", description: "Use TanStack Query for server-state caching and Redux Toolkit for shared client state, alongside page-load optimization." },
      { title: "Continuous quality", description: "Use Microsoft Clarity to identify UX friction and React Testing Library and Vitest for automated tests." },
    ],
    outcome: ["Improved page load performance by approximately 25%.", "Delivered core customer-facing commerce flows.", "Integrated analytics and automated testing into development."],
  },
];

export const skills = [
  { title: "Frontend", description: "Production expertise", technologies: ["React", "Next.js", "TypeScript", "JavaScript", "HTML & CSS", "MUI", "Tailwind CSS"] },
  { title: "Architecture", description: "Scalable interfaces", technologies: ["Component libraries", "Multi-tenant UI", "RBAC", "i18n & RTL", "Feature flags", "Redux Toolkit", "TanStack Query"] },
  { title: "Backend & data", description: "Hands-on projects and modernization", technologies: ["Node.js", "Express", "REST APIs", "PostgreSQL", "Prisma", "Redis", "BullMQ", "Java", "Spring Boot"] },
  { title: "Engineering quality", description: "Reliable delivery", technologies: ["React Testing Library", "Vitest", "Performance", "Microsoft Clarity", "Git", "Vite", "CI/CD familiarity"] },
];
