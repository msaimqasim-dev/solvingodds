import type { MediaAsset } from "./homepageContent";
import { servicePath } from "./services";

export interface AboutExpertiseItem {
  number: string;
  slug: string;
  title: string;
  discipline: string;
  description: string;
  href: string;
  image: MediaAsset;
}

export interface AboutPrinciple {
  number: string;
  title: string;
  description: string;
}

export interface AboutApproachStage {
  number: string;
  title: string;
  description: string;
  cue: string;
}

export const ABOUT_PAGE = {
  seo: {
    title: "About Our Founder-Led Studio | SolvingOdds",
    description:
      "Meet the small independent studio behind SolvingOdds. Work directly with our founder on websites, graphic design, social media or white-label agency projects.",
  },
  hero: {
    eyebrow: "ABOUT SOLVINGODDS",
    headlineLines: ["A Small Studio.", "Founder-Led."],
    description:
      "SolvingOdds is an independent digital studio. We design and build websites and create branded content for local businesses and agencies.",
    image: {
      src: "/images/about/hero-creative-team.webp",
      alt: "Creative team meeting in a modern studio",
      aspect: "21 / 9",
      credit: "Pexels",
      fallbackLabel: "Creative team meeting in a modern studio",
    } as MediaAsset,
  },
  story: {
    eyebrow: "WORKING TOGETHER",
    headlineLines: ["Direct access", "to our founder."],
    paragraphs: [
      "You share your brief with the founder, who stays involved through delivery. Together, we agree on what to make, when to review it and what it will cost.",
      "Design and development happen together. We check how layouts work in a browser and flag technical requirements before you approve the design.",
    ],
    primaryImage: {
      src: "/images/about/story-brainstorming.webp",
      alt: "Person arranging ideas on a wall of sticky notes",
      aspect: "4 / 5",
      credit: "Pexels",
      fallbackLabel: "Person arranging ideas on a wall of sticky notes",
    } as MediaAsset,
    secondaryImage: {
      src: "/images/about/story-collaboration.webp",
      alt: "Colleagues brainstorming together",
      aspect: "16 / 10",
      credit: "Pexels",
      fallbackLabel: "Colleagues brainstorming together",
    } as MediaAsset,
  },
  expertise: {
    eyebrow: "OUR EXPERTISE",
    headlineLines: ["What we", "deliver."],
    items: [
      {
        number: "01",
        slug: "web-design-development",
        title: "Web Design & Development",
        discipline: "WEBSITES",
        description:
          "New sites, redesigns and custom frontend builds, with backend work scoped per project.",
        href: servicePath("web-design-development"),
        image: {
          src: "/images/about/expertise-web-development.webp",
          alt: "Person using a desktop computer and laptop",
          aspect: "16 / 10",
          credit: "Pexels",
          fallbackLabel: "Person using a desktop computer and laptop",
        },
      },
      {
        number: "02",
        slug: "social-media-services",
        title: "Graphic Design & Social Media",
        discipline: "GRAPHICS & CONTENT",
        description:
          "Branded graphics, content calendars and social media management.",
        href: servicePath("social-media-services"),
        image: {
          src: "/images/about/expertise-social-production.webp",
          alt: "Film crew working behind the scenes",
          aspect: "16 / 10",
          credit: "Pexels",
          fallbackLabel: "Film crew working behind the scenes",
        },
      },
    ] as AboutExpertiseItem[],
  },
  principles: {
    eyebrow: "OUR PRINCIPLES",
    headlineLines: ["What you", "can expect."],
    items: [
      {
        number: "01",
        title: "Clear requirements",
        description:
          "We agree on deliverables and deadlines with you.",
      },
      {
        number: "02",
        title: "Personal attention",
        description:
          "Our founder reviews your feedback and helps resolve open questions.",
      },
      {
        number: "03",
        title: "White-label support",
        description:
          "For agency projects, we work confidentially under your brand.",
      },
    ] as AboutPrinciple[],
  },
  approach: {
    eyebrow: "OUR PROCESS",
    headlineLines: ["From brief", "to handover."],
    intro:
      "You’ll know what to provide and when to review the work.",
    image: {
      src: "/images/about/approach-planning.webp",
      alt: "Technical plan beside a tablet and laptop",
      aspect: "4 / 3",
      credit: "Pexels",
      fallbackLabel: "Technical plan beside a tablet and laptop",
    } as MediaAsset,
    stages: [
      {
        number: "01",
        title: "Share the brief",
        description:
          "Tell us about your audience, goals and existing materials.",
        cue: "Context & Goals",
      },
      {
        number: "02",
        title: "Set the scope",
        description:
          "We agree on tasks, deadlines and review dates.",
        cue: "Direction & Scope",
      },
      {
        number: "03",
        title: "Review drafts",
        description:
          "You give feedback on designs, working pages or sample posts.",
        cue: "Focused Delivery",
      },
      {
        number: "04",
        title: "Approve delivery",
        description:
          "We make final revisions and confirm any ongoing support.",
        cue: "Review & Continuity",
      },
    ] as AboutApproachStage[],
  },
  cta: {
    eyebrow: "WORK WITH US",
    headlineLines: ["Tell us about", "your project."],
    description:
      "Send a short brief and any deadlines.",
    label: "Contact Us",
    href: "/contact",
  },
};
