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

export const BOOKING_URL = "https://calendly.com/solvingodds/discovery-call";

export const BRAND = {
  name: "SolvingOdds",
  websiteLabel: "solvingodds.com",
  websiteUrl: "https://solvingodds.com/",
  tagline: "Independent Digital Studio",
  footerSummary:
    "SolvingOdds is a founder-led independent digital studio offering web design, custom development, graphic design and social media services for local businesses and white-label support for agencies.",
  // Populate with verified profile URLs once official accounts are confirmed
  socialLinks: [] as SocialLink[],
};

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/", index: "01" },
  { label: "Services", href: "/services", index: "02" },
  { label: "Our Work", href: "/#work", index: "03" },
  { label: "About", href: "/about", index: "04" },
  { label: "Contact", href: "/contact", index: "05" },
];

export const HERO_CONTENT = {
  eyebrow: "INDEPENDENT DIGITAL STUDIO",
  headlineLines: ["Your Partner in Design,", "Development & Growth."],
  description:
    "We help local businesses build a stronger online presence through custom websites and creative design, while supporting agencies with reliable white-label services.",
  primaryCta: {
    label: "Book a 15-Min Discovery Call",
    href: BOOKING_URL,
  },
  secondaryCta: {
    label: "View Our Work",
    href: "#work",
  },
  serviceLabels: [
    {
      number: "01",
      label: "Web Design & Development",
      href: servicePath(serviceForHomeId("service-01")!.slug),
    },
    {
      number: "02",
      label: "Graphic Design & Social Media",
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
  headlineLines: ["A Small Studio.", "A Personal Approach."],
  description:
    "You work directly with our founder. We bring design and development together around your business or your agency’s brief.",
  cta: {
    label: "See How We Work",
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
      discipline: "Graphic Design & Social Media",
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

export const AGENCY_CONTENT = {
  eyebrow: "FOR AGENCIES",
  heading: "Your Extended Design & Development Team.",
  description:
    "Need extra support for client projects? We partner with agencies to deliver reliable design and custom development under their brand, without the commitment of hiring in-house.",
  capabilities: [
    "White-label website design and development",
    "UI/UX design",
    "Graphic design and social media creatives",
    "Flexible, project-based support",
    "Confidential collaboration",
  ],
  ctaLabel: "Discuss a Partnership",
};

export const SERVICES_CONTENT = {
  eyebrow: "STUDIO SERVICES",
  headlineLines: ["What We", "Do."],
  description:
    "Choose one service or combine a new website with graphics and social content.",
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
      shortLabel: "Websites",
      description:
        "We build websites that make it easy to find your services and get in touch.",
      capabilities: serviceForHomeId("service-01")!.overview.capabilities,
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
      title: "Graphic Design & Social Media",
      shortLabel: "Graphics & Content",
      description:
        "We design branded graphics and plan posts for your social channels.",
      capabilities: serviceForHomeId("service-02")!.overview.capabilities,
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
  eyebrow: "OUR PROCESS",
  headlineLines: ["How We", "Work."],
  stages: [
    {
      number: "01",
      title: "Discover",
      description:
        "Tell us who you serve and what you need.",
      detail: "Goals, context & requirements",
    },
    {
      number: "02",
      title: "Plan",
      description:
        "We agree on deliverables, deadlines and costs.",
      detail: "Scope, roadmap & structure",
    },
    {
      number: "03",
      title: "Design & Build",
      description:
        "You review drafts and working pages as we go.",
      detail: "Design, build & create",
    },
    {
      number: "04",
      title: "Review & Deliver",
      description:
        "We make agreed revisions and hand over the finished work.",
      detail: "Review, iteration & continuity",
    },
  ] as ApproachStage[],
};

export const WHY_CONTENT = {
  eyebrow: "WHY SOLVINGODDS",
  headlineLines: ["Why Work", "With Us?"],
  principles: [
    {
      number: "01",
      title: "A Scope That Fits",
      description:
        "Choose a single deliverable or a full project.",
    },
    {
      number: "02",
      title: "Clear Review Points",
      description:
        "You know when to expect drafts and give feedback.",
    },
    {
      number: "03",
      title: "Direct Contact",
      description:
        "Our founder stays involved from the first call to handover.",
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
  headlineLines: ["Frequently Asked", "Questions."],
  items: [
    {
      id: "faq-01",
      question: "Can you redesign my existing website?",
      answer:
        "Yes. We review what works, what needs to change and which features to keep.",
    },
    {
      id: "faq-02",
      question: "How long does a project take?",
      answer:
        "It depends on scope, content and feedback. We agree on dates before we start.",
    },
    {
      id: "faq-03",
      question: "How will we work together?",
      answer:
        "Our founder is your point of contact. You review the work at agreed milestones.",
    },
    {
      id: "faq-04",
      question: "How do revisions work?",
      answer:
        "We agree on revision rounds upfront and discuss any extra work with you first.",
    },
    {
      id: "faq-05",
      question: "Can you help after the website launches?",
      answer:
        "Yes. We agree on maintenance tasks and support terms separately for each site.",
    },
    {
      id: "faq-06",
      question: "Can I hire SolvingOdds for one service?",
      answer:
        "Yes. You can hire us for a single task, such as a redesign or a set of social graphics.",
    },
  ] as FaqItem[],
};

export const FINAL_CTA_CONTENT = {
  eyebrow: "HAVE A PROJECT IN MIND?",
  headlineLines: ["Let's Discuss", "Your Project."],
  description:
    "Bring your idea or client brief to a 15-minute call.",
  ctaLabel: "Book a Discovery Call",
};
