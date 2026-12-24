// Single source of truth for the site's content.
// Edit text, links and numbers here instead of hunting through components.

export const LINKS = {
  whatsapp: "https://wa.me/2348146447551",
  allProjects: "/projects",
  cv: "/AKANBI_ABDULAZEEZ_KOLAWOLE_CV.pdf",
  twitter: "https://x.com/harziizdevps",
  instagram: "https://www.instagram.com/harzzie711/",
  linkedin: "https://www.linkedin.com/in/abdulazeez-akanbi-91328b3a7/",
  github: "https://github.com/harziz712",
} as const;

export const NAV_ITEMS = [
  { label: "Services", href: "/#services" },
  { label: "Projects", href: "/#projects" },
  { label: "Testimonials", href: "/#testimonials" },
  { label: "Contact", href: "/#contact" },
] as const;

export type Project = {
  title: string;
  image: string;
  alt: string;
  /** Live demo URL. Leave out if the project isn't deployed; only the Code button shows. */
  link?: string;
  github: string;
  stack: string[];
  description: string;
  /** Filter tab on /projects. Defaults to "Website". */
  category?: string;
  /** Which part of the screenshot to keep when a card crops it. Defaults to "object-top". */
  imagePosition?: string;
};

export const PROJECTS: Project[] = [
  {
    title: "CaptionCrafter AI",
    image: "/captioncrafter.webp",
    imagePosition: "object-left-top",
    alt: "CaptionCrafter writing an Instagram caption with the first visible line highlighted",
    github: "https://github.com/Harziz712/CaptionCrafter_Ai",
    category: "AI",
    stack: ["React 19", "TypeScript", "Vite", "Gemini", "Tailwind"],
    description:
      "Describe a post and get three captions with different openings. A highlighter shows what followers see before \"more\" across 10 platforms, with one-tap rewrites and 10 languages including Pidgin, Yoruba, Hausa and Igbo. The API key stays on the server.",
  },
  {
    title: "TWIF – The Way It Fits",
    image: "/twif.webp",
    imagePosition: "object-center",
    alt: "TWIF concept: the headline 'The way it fits' stretched above a tailor's tape set to 46 inches",
    github: "https://github.com/Harziz712/twif",
    stack: ["Next.js 15", "React 19", "TypeScript", "Tailwind", "Vitest"],
    description:
      "Unofficial concept shop for Nigerian menswear where the size guide is the headline: drag the tape to your chest size and the letters stretch to match. Remembers your measurements, picks your size, and runs a demo checkout.",
  },
  {
    title: "Jiggy Thrills",
    image: "/jiggy.webp",
    imagePosition: "object-left-top", // the site's title sits on the left edge
    alt: "Jiggy Thrills party games homepage with 3D floating game pieces",
    link: "https://jiggy-thrills.vercel.app/",
    github: "https://github.com/Harziz712/jiggy-thrills",
    stack: ["Next.js", "TypeScript", "Three.js", "Supabase"],
    description:
      "Ten Naija party games in one app, including Ludo, Ayo, Whot-style cards and trivia. Play the bot, pass one phone around, or share a room link so friends join live from their own phones.",
  },
  {
    title: "Zeez GymHub",
    image: "/fit.webp",
    alt: "Zeez GymHub fitness platform homepage",
    link: "https://zeezgymhub.vercel.app/",
    github: "https://github.com/Harziz712/fitmode-demo",
    stack: ["React", "Tailwind", "Framer Motion"],
    description:
      "A fitness platform with curated workout plans, nutrition guidance and programs, built mobile-first with an interactive UI that makes it easy to track goals.",
  },
  {
    title: "Housify",
    image: "/housify.webp",
    alt: "Housify real estate listings page",
    link: "https://housify-cehf.onrender.com/",
    github: "https://github.com/Harziz712/housify",
    stack: ["React", "Tailwind"],
    description:
      "A real estate showcase where users browse property listings, images and details through a clean, responsive interface.",
  },
  {
    title: "Apple Website Clone",
    image: "/apple.webp",
    alt: "Apple iPhone 15 Pro landing page clone",
    link: "https://apple-website-5rki.onrender.com/",
    github: "https://github.com/Harziz712/Apple_website",
    stack: ["React", "GSAP", "Three.js"],
    description:
      "A pixel-careful recreation of Apple's iPhone landing page, focused on scroll-driven transitions, typography and performance.",
  },
  {
    title: "HarziizME Portfolio",
    image: "/zeez.webp",
    alt: "HarziizME personal portfolio homepage",
    link: "https://harziiz-me.vercel.app/",
    github: "https://github.com/Harziz712/HarziizME",
    stack: ["Next.js", "TypeScript", "Framer Motion"],
    description:
      "My previous portfolio: animated, responsive and built to present projects and services with clear calls to action.",
  },
];

// TODO(Harziiz): make sure every testimonial below is a real quote from a real
// client, and swap the initials avatar for their photo (put it in /public and
// set `avatar`). Fake-looking testimonials hurt more than having none.
export type Testimonial = {
  name: string;
  company: string;
  rating: number;
  message: string;
  avatar?: string;
};

export const TESTIMONIALS: Testimonial[] = [
  {
    name: "James Gray",
    company: "Airtime Ease",
    rating: 5,
    message:
      "The designs exceeded our expectations! Every element felt purposeful, creating a seamless and visually stunning brand identity.",
  },
  {
    name: "Jace Darwin",
    company: "GameHub Inc.",
    rating: 4.9,
    message: "Highly collaborative and deeply creative. Our brand is now memorable thanks to the new visuals.",
  },
  {
    name: "dd3vahmad",
    company: "Acqua",
    rating: 5,
    message: "Fantastic execution and intuitive design. Exceeded all performance goals we set.",
  },
  {
    name: "Eiona Smith",
    company: "OJAA",
    rating: 4.8,
    message: "Loved the attention to detail and the storytelling in the visuals. Highly recommended!",
  },
];

// Short quotes floating in the hero. TODO(Harziiz): keep only real ones.
export const HERO_QUOTES = [
  { text: "Working with him was a game changer!", author: "dd3vahmad" },
  { text: "We increased our conversions by 200%", author: "Zeezdevps" },
];

// TODO(Harziiz): only use numbers you can back up.
export const STATS = [
  { value: 100, suffix: "%", decimals: 0, label: "Upwork Job Success" },
  { value: 30, suffix: "+", decimals: 0, label: "Projects Deployed" },
  { value: 4.8, suffix: "", decimals: 1, label: "Average Client Rating" },
];

export const EXPERIENCE = [
  { role: "Software Engineer", company: "Uptime CMMS · Multi-tenant SaaS", year: "2025 – 2026" },
  { role: "Automation & Analytics Support", company: "Workforce Group, Nigeria", year: "2025 – Present" },
  { role: "Freelance Automation & AI Integration Engineer", company: "Upwork / Fiverr · 100% Job Success", year: "2024 – Present" },
  { role: "Coding Tutor", company: "CSFirst, Lagos", year: "2022" },
];

export const SKILLS = [
  "TypeScript",
  "React",
  "Next.js",
  "Node.js",
  "Express",
  "Python",
  "PostgreSQL",
  "Prisma",
  "Redis",
  "Socket.io",
  "AWS",
  "Cloudflare",
  "OpenAI API",
  "Retell AI",
  "Twilio",
  "n8n",
  "Make.com",
  "GoHighLevel",
  "Playwright",
];

// Work from the resume that doesn't have a public link/screenshot (client and team projects).
export const CASE_STUDIES = [
  {
    title: "Uptime CMMS",
    role: "Software Engineer",
    period: "2025 – 2026",
    tag: "SaaS",
    summary:
      "Multi-tenant maintenance management platform. Joined on the frontend and took over backend work: RBAC permissions, tenant data isolation and production incident fixes across AWS and Cloudflare.",
    stack: ["Next.js", "Node.js", "Prisma", "PostgreSQL", "AWS"],
  },
  {
    title: "STUR – POS & Inventory",
    role: "Frontend Engineer",
    period: "",
    tag: "Web App",
    summary:
      "Built the full frontend for a POS and inventory system: purchase orders, stock movements, a live analytics dashboard and a printable receipt system, wired to a validated Node.js API.",
    stack: ["React", "TypeScript", "Tailwind", "shadcn/ui"],
  },
  {
    title: "AI Voice Receptionist",
    role: "Novasite · Freelance",
    period: "",
    tag: "AI",
    summary:
      "Built and deployed an inbound AI voice receptionist that answers live customer calls in production for a home-services business.",
    stack: ["Retell AI", "Twilio", "Prompt engineering"],
  },
  {
    title: "GoHighLevel CRM Build",
    role: "FlowBridge Agency · Freelance",
    period: "",
    tag: "Automation",
    summary:
      "6-phase CRM build: 22 live pages, 32 custom fields, 2 pipelines, 6 automated workflows, 3 analytics dashboards and A2P 10DLC approval.",
    stack: ["GoHighLevel", "Workflows", "A2P 10DLC"],
  },
  {
    title: "AcQua – Fish Farm Accounting",
    role: "Frontend & Dashboard",
    period: "Oct 2024 – Present",
    tag: "Web App",
    image: "/slideimg3.webp",
    summary:
      "Built the front end and dashboard for a fish farm accounting product, improving data rendering speed by ~20% and engagement by ~30%.",
    stack: ["React", "Dashboards"],
  },
  {
    title: "GameHub – Game Discovery",
    role: "Design & Frontend",
    period: "Sept – Nov 2024",
    tag: "Web App",
    summary: "Designed and built a responsive landing page and browsing interface for a game-discovery platform.",
    stack: ["React", "UI Design"],
  },
  {
    title: "Event Registration Automation",
    role: "US nonprofit · Freelance",
    period: "",
    tag: "Automation",
    summary:
      "Node.js + Playwright system that schedules timezone-aware registrations across multiple events automatically.",
    stack: ["Node.js", "Playwright"],
  },
];

export const FAQS = [
  {
    question: "What services do you offer?",
    answer:
      "Full-stack web development (Next.js, Node.js, PostgreSQL), SaaS backends with RBAC and multi-tenancy, AI voice agents and chat assistants, CRM builds (GoHighLevel, Zoho) and workflow automation with n8n and Make.com.",
  },
  {
    question: "How do I start working with you?",
    answer:
      "Send me a message on WhatsApp or any of my socials. We'll talk through your goals, scope and timeline, then I'll send a proposal.",
  },
  {
    question: "What tools and stack do you use?",
    answer:
      "TypeScript, React and Next.js on the frontend; Node.js, Express, Prisma, PostgreSQL and Redis on the backend; AWS, Vercel and Cloudflare for deployment; OpenAI, Retell AI, Twilio, n8n and Make.com for AI and automation.",
  },
  {
    question: "How long does a project take?",
    answer:
      "It depends on scope, but most websites take 1–4 weeks from kickoff to launch. Apps and larger platforms are planned in milestones.",
  },
  {
    question: "Do you provide revisions?",
    answer: "Yes. Every package includes revision rounds so the final product matches what you need.",
  },
  {
    question: "Can you redesign or rebuild my existing website?",
    answer: "Absolutely. I can modernise the design, improve performance and SEO, or migrate it to a new stack.",
  },
  {
    question: "What is your pricing structure?",
    answer: "Pricing depends on project size. I offer fixed packages for common projects and custom quotes for everything else.",
  },
];

export const STEPS = [
  {
    title: "Let's Get In Touch",
    description: "Reach out on WhatsApp or socials to talk about your project, goals and ideas.",
  },
  {
    title: "Plan & Design",
    description: "We lock in scope, then I design screens that fit your brand and your users.",
  },
  {
    title: "Build",
    description: "I turn the designs into a fast, scalable product, sharing progress as I go.",
  },
  {
    title: "Launch & Support",
    description: "You get a tested, deployed product, with support after launch.",
  },
];

export const COMPARISONS = [
  {
    good: "Skilled Professional",
    goodText: "Years of hands-on experience across web, mobile and cloud, so execution is clean.",
    bad: "Inexperienced Hire",
    badText: "Inconsistent results, missed edge cases and overlooked details.",
  },
  {
    good: "Future-Ready Builds",
    goodText: "Modern, scalable code and design that grows with your business.",
    bad: "Outdated Concepts",
    badText: "Stale tech and design that hold your brand back.",
  },
  {
    good: "Client-Centric Collaboration",
    goodText: "Your vision leads. I work closely with you and keep you in the loop.",
    bad: "Detached Communication",
    badText: "Poor feedback loops lead to misaligned outcomes.",
  },
  {
    good: "Timely Delivery",
    goodText: "Regular progress updates and deliverables on schedule.",
    bad: "Unreliable Timelines",
    badText: "Last-minute changes and slipping deadlines compromise quality.",
  },
];

export const MARQUEE_TOP = [
  "Website Design",
  "Mobile App Development",
  "UI/UX Design",
  "Framer Migration",
  "Webflow Design",
  "Wix Design",
  "Squarespace Design",
  "WordPress Design",
  "n8n",
  "Automation",
  "AI Agents",
  "Software Engineering",
  "Web Development",
];

export const MARQUEE_BOTTOM = [
  "Optimization",
  "Custom Code",
  "SEO",
  "Brand Management",
  "Social Media Management",
  "Landing Pages",
  "Websites",
  "3D Models",
  "3D Animated Websites",
  "Workflows",
  "AI",
  "API Integration",
  "Supabase Integrations",
  "Database Management",
];

// ---------- /projects page ----------

export type ProjectEntry = {
  title: string;
  category: string;
  description: string;
  stack: string[];
  image?: string;
  alt?: string;
  link?: string;
  github?: string;
  role?: string;
  period?: string;
  imagePosition?: string;
};

/** Everything on the /projects page: live projects (with screenshots) first, then client & team work. */
export const ALL_PROJECTS: ProjectEntry[] = [
  ...PROJECTS.map((p) => ({ ...p, category: p.category ?? "Website" })),
  ...CASE_STUDIES.map((c) => ({
    title: c.title,
    category: c.tag,
    description: c.summary,
    stack: c.stack,
    role: c.role,
    period: c.period || undefined,
    image: "image" in c ? (c.image as string) : undefined,
    alt: "image" in c ? `${c.title} screenshot` : undefined,
  })),
];

export const PROJECT_FILTERS = ["All", ...Array.from(new Set(ALL_PROJECTS.map((p) => p.category)))];
