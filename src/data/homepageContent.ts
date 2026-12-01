import { serviceForHomeId, servicePath } from "./services";

export interface MediaAsset {
  src: string;
  alt: string;
  aspect: string;
  credit: string;
  fallbackLabel: string;
}

export interface NavItem {
  label: string;
  href: string;
  index: string;
}

export interface GalleryItem {
  id: string;
  code: string;
  caption: string;
  discipline: string;
  parallaxSpeed: number;
  media: MediaAsset;
}

export interface ServiceItem {
  id: string;
  href: string;
  number: string;
  title: string;
  shortLabel: string;
  description: string;
  capabilities: string[];
  media: MediaAsset;
}



export interface ApproachStage {
  number: string;
  title: string;
  description: string;
  detail: string;
}

export interface PrincipleItem {
  number: string;
  title: string;
  description: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface SocialLink {
  label: string;
  url: string;
}

export const BRAND = {
  name: "SolvingOdds",
  websiteLabel: "solvingodds.com",
  websiteUrl: "https://solvingodds.com/",
  tagline: "Independent Digital Studio",
  footerSummary:
    "SolvingOdds is a founder-led independent digital studio specializing in web design, development, and creative social media work.",
  // Populate with verified profile URLs once official accounts are confirmed
  socialLinks: [] as SocialLink[],
};

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/", index: "01" },
  { label: "Services", href: "/services", index: "02" },
  { label: "Our Work", href: "/#work", index: "03" },
  { label: "About Us", href: "/about", index: "04" },
  { label: "Contact", href: "/contact", index: "05" },
];

export const HERO_CONTENT = {
  eyebrow: "INDEPENDENT DIGITAL STUDIO",
  headlineLines: ["Design that stands out.", "Development that delivers."],
  description:
    "We build modern websites and creative digital experiences that help businesses make a stronger impression and connect with the right customers.",
  primaryCta: {
    label: "Explore Our Work",
    href: "#work",
  },
  secondaryCta: {
    label: "Let's Talk",
    href: "/contact",
  },
  serviceLabels: [
    {
      number: "01",
      label: "Web Design & Development",
      href: servicePath(serviceForHomeId("service-01")!.slug),
    },
    {
      number: "02",
      label: "Social Media & Creative Services",
      href: servicePath(serviceForHomeId("service-02")!.slug),
    },
  ],
  media: {
    src: "/images/home/hero-development-studio.webp",
    alt: "Developer at work in a modern design studio",
    aspect: "16 / 9",
    credit: "Pexels",
    fallbackLabel: "Developer at work in a modern design studio",
  } as MediaAsset,
};

export const ABOUT_CONTENT = {
  eyebrow: "WHO WE ARE",
  headlineLines: ["Independent by nature.", "Intentional by design."],
  description:
    "SolvingOdds is a founder-led digital studio combining thoughtful design, modern development, and creative communication. We work closely with businesses to create purposeful digital experiences without unnecessary complexity.",
  cta: {
    label: "Discover Our Approach",
    href: "#approach",
  },
  gallery: [
    {
      id: "gallery-01",
      code: "FIG. 01",
      caption: "Structured creative direction",
      discipline: "Perspective",
      parallaxSpeed: -28,
      media: {
        src: "/images/home/gallery-creative-direction.webp",
        alt: "Designers working together on a laptop",
        aspect: "3 / 4",
        credit: "Pexels",
        fallbackLabel: "Designers working together on a laptop",
      },
    },
    {
      id: "gallery-02",
      code: "FIG. 02",
      caption: "Thoughtful digital interfaces",
      discipline: "Web Design & Development",
      parallaxSpeed: 22,
      media: {
        src: "/images/home/gallery-digital-interfaces.webp",
        alt: "Digital drawing on a tablet beside a pencil",
        aspect: "16 / 10",
        credit: "Pexels",
        fallbackLabel: "Digital drawing on a tablet beside a pencil",
      },
    },
    {
      id: "gallery-03",
      code: "FIG. 03",
      caption: "Visual content production",
      discipline: "Social Media & Creative Services",
      parallaxSpeed: -18,
      media: {
        src: "/images/home/gallery-content-production.webp",
        alt: "Professional video production equipment in a studio",
        aspect: "4 / 3",
        credit: "Pexels",
        fallbackLabel: "Professional video production equipment in a studio",
      },
    },
    {
      id: "gallery-04",
      code: "FIG. 04",
      caption: "From design to development",
      discipline: "Web Design & Development",
      parallaxSpeed: 26,
      media: {
        src: "/images/services/web/offering-development.webp",
        alt: "People pointing at code on a laptop screen",
        aspect: "16 / 10",
        credit: "Pexels",
        fallbackLabel: "People pointing at code on a laptop screen",
      },
    },
  ] as GalleryItem[],
};

export const SERVICES_CONTENT = {
  eyebrow: "WHAT WE DO",
  headlineLines: ["Two disciplines.", "One clear direction."],
  description:
    "We bring design, development, and creative communication together around what your business needs.",
  cta: {
    label: "Explore Services",
    href: "/services",
  },
  items: [
    {
      id: "service-01",
      href: servicePath(serviceForHomeId("service-01")!.slug),
      number: "01",
      title: "Web Design & Development",
      shortLabel: "Digital Experiences",
      description:
        "Modern, responsive websites designed around your business goals, combining distinctive visuals, intuitive experiences, and dependable functionality.",
      capabilities: [
        "UI/UX Design",
        "Website Design & Redesign",
        "Frontend & Custom Web Development",
        "Responsive Website Development",
      ],
      media: {
        src: "/images/home/service-web-development.webp",
        alt: "Developer working on code in an office",
        aspect: "16 / 10",
        credit: "Pexels",
        fallbackLabel: "Developer working on code in an office",
      },
    },
    {
      id: "service-02",
      href: servicePath(serviceForHomeId("service-02")!.slug),
      number: "02",
      title: "Social Media & Creative Services",
      shortLabel: "Brand Communication",
      description:
        "Purposeful visual content and consistent brand communication designed to strengthen your digital presence.",
      capabilities: [
        "Social Media Management",
        "Social Media Design",
        "Graphic Design",
        "Content Creation & Strategy",
      ],
      media: {
        src: "/images/home/service-social-media.webp",
        alt: "Team collaborating around printed charts",
        aspect: "16 / 10",
        credit: "Pexels",
        fallbackLabel: "Team collaborating around printed charts",
      },
    },
  ] as ServiceItem[],
};



export const APPROACH_CONTENT = {
  eyebrow: "HOW WE WORK",
  headlineLines: ["Clear thinking.", "Thoughtful execution."],
  stages: [
    {
      number: "01",
      title: "Discover",
      description:
        "We start by understanding the business, its challenges, and what needs to be achieved.",
      detail: "Goals, context & requirements",
    },
    {
      number: "02",
      title: "Plan",
      description:
        "We define a clear direction, priorities, and practical next steps.",
      detail: "Scope, roadmap & structure",
    },
    {
      number: "03",
      title: "Create & Execute",
      description:
        "We design, build, and share work at agreed milestones so you can guide the details as they take shape.",
      detail: "Design, build & create",
    },
    {
      number: "04",
      title: "Refine & Support",
      description:
        "We review progress, make improvements, and support the next stage of work.",
      detail: "Review, iteration & continuity",
    },
  ] as ApproachStage[],
};

export const WHY_CONTENT = {
  eyebrow: "WHY SOLVINGODDS",
  headlineLines: ["Creative perspective.", "Practical solutions."],
  principles: [
    {
      number: "01",
      title: "Built Around Your Needs",
      description:
        "We begin with your goals instead of forcing every project into the same solution.",
    },
    {
      number: "02",
      title: "Clarity at Every Step",
      description:
        "We value straightforward communication and a process that is easy to follow.",
    },
    {
      number: "03",
      title: "Work Directly With the Founder",
      description:
        "You work directly with the studio founder from the first conversation through review and handover.",
    },
  ] as PrincipleItem[],
  media: {
    src: "/images/home/team-brainstorming.webp",
    alt: "Team brainstorming in a meeting room",
    aspect: "3 / 4",
    credit: "Pexels",
    fallbackLabel: "Team brainstorming in a meeting room",
  } as MediaAsset,
};

export const FAQ_CONTENT = {
  eyebrow: "COMMON QUESTIONS",
  headlineLines: ["Good questions.", "Clear answers."],
  items: [
    {
      id: "faq-01",
      question: "Can you redesign my existing website?",
      answer:
        "Yes. We review your existing site, discuss what needs to improve, and decide together what content, structure, or features are worth keeping.",
    },
    {
      id: "faq-02",
      question: "How long does a project take?",
      answer:
        "Timing depends on the scope, content readiness, and feedback. We agree on milestones and review points before work begins.",
    },
    {
      id: "faq-03",
      question: "How will we work together?",
      answer:
        "You work directly with the studio founder. We agree on priorities together and share work at clear points so your feedback can shape the result.",
    },
    {
      id: "faq-04",
      question: "How do revisions work?",
      answer:
        "We agree on review rounds and what they cover before work begins. If feedback changes the scope, we discuss what that means for the project before proceeding.",
    },
    {
      id: "faq-05",
      question: "Can you help after the website launches?",
      answer:
        "Yes. Tell us what ongoing updates or support you need and we can agree on a plan that fits your site.",
    },
    {
      id: "faq-06",
      question: "Can I hire SolvingOdds for one service?",
      answer:
        "Yes. You can work with us on website design and development or social media and creative services, or combine the two around a shared goal.",
    },
  ] as FaqItem[],
};

export const FINAL_CTA_CONTENT = {
  eyebrow: "HAVE A PROJECT IN MIND?",
  headlineLines: ["Let's build something", "meaningful."],
  description:
    "Have a website that needs a fresh perspective or a brand that deserves a stronger digital presence? Let's talk.",
  ctaLabel: "Start a Conversation",
};
