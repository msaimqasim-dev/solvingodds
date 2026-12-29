import type { MediaAsset } from "./homepageContent";

export type ServiceOffering = {
  title: string;
  description: string;
  image?: MediaAsset;
};

export type Service = {
  id: string;
  number: string;
  slug: string;
  title: string;
  shortTitle: string;
  discipline: string;
  eyebrow: string;
  heroHeadline: string;
  heroLines: string[];
  heroDescription: string;
  heroImage: MediaAsset;
  heroPosition: string;
  overview: {
    headline: string;
    description: string;
    label: string;
    capabilities: string[];
    image: MediaAsset;
  };
  introduction: {
    headline: string[];
    description: string;
    approach: string;
    image: MediaAsset;
  };
  offerings: ServiceOffering[];
  process: { title: string; description: string }[];
  benefits: { title: string; description: string }[];
  benefitsHeadline: string[];
  faqs: { question: string; answer: string }[];
  cta: { headline: string[]; description: string; label: string };
  seo: { title: string; description: string };
};

function photo(file: string, alt: string): MediaAsset {
  return {
    src: `/images/services/${file}.webp`,
    alt,
    credit: "Pexels",
    fallbackLabel: alt,
    aspect: "16 / 10",
  };
}

export const SERVICES: Record<string, Service> = {
  "web-design-development": {
    id: "service-01",
    number: "01",
    slug: "web-design-development",
    title: "Web Design & Development",
    shortTitle: "Web Design & Development",
    discipline: "WEBSITES",
    eyebrow: "WEB DESIGN & DEVELOPMENT",
    heroHeadline: "Websites for local businesses.",
    heroLines: ["Websites for", "local businesses."],
    heroDescription:
      "We design and build custom sites that help customers understand your services and contact you.",
    heroImage: photo("web/hero-developer", "Developer working at a curved monitor"),
    heroPosition: "60% center",
    overview: {
      image: photo("overview-web-development", "Laptop displaying code in a modern workspace"),
      headline: "Make it easy to get in touch.",
      description:
        "From a first website to a full redesign, we build pages that work on phones, tablets and desktops.",
      label: "Explore Web Services",
      capabilities: [
        "Website Design",
        "Website Redesign",
        "UI/UX Design",
        "Custom Frontend Development",
      ],
    },
    introduction: {
      headline: ["Plan your site", "around your customers."],
      description:
        "What do visitors need to know before they call, request a quote or send an inquiry?",
      approach:
        "We use those questions to plan your pages. For agency work, we can also build from approved designs under your brand.",
      image: photo("web/introduction-laptop", "People reviewing a business plan on a laptop"),
    },
    offerings: [
      {
        title: "Website Design",
        description:
          "We turn your content and brand materials into page layouts that explain what you do.",
        image: photo("web/offering-website-design", "Design workspace with color swatches"),
      },
      {
        title: "Website Redesign",
        description:
          "We review your current site, keep useful content and update the layout and navigation.",
        image: photo("web/offering-development", "People pointing at code on a laptop screen"),
      },
      {
        title: "UI/UX Design",
        description:
          "We map the steps from browsing services to sending an inquiry, then design the menus, buttons and forms.",
        image: photo("web/offering-responsive", "Laptop and smartphone in a modern workspace"),
      },
      {
        title: "Custom Frontend Development",
        description:
          "We turn approved designs into responsive pages. Backend development, integrations and ongoing support are scoped separately for each project.",
        image: photo("web/offering-ui-ux", "Person designing on a tablet with a stylus"),
      },
    ],
    process: [
      {
        title: "Discover",
        description:
          "Review your audience, content and goals.",
      },
      {
        title: "Structure & Design",
        description:
          "Agree on the site map and page layouts.",
      },
      {
        title: "Develop",
        description:
          "Build pages and connect any agreed integrations.",
      },
      {
        title: "Test & Refine",
        description:
          "Test menus, forms and layouts before handover.",
      },
    ],
    benefitsHeadline: ["How visitors", "use your site."],
    benefits: [
      {
        title: "Understand your offer",
        description:
          "Headings and images show visitors what you do at a glance.",
      },
      {
        title: "Find your services",
        description:
          "Clear menus help customers reach the right page.",
      },
      {
        title: "Contact you on mobile",
        description:
          "Readable forms and easy-to-tap links make inquiries simpler on phones.",
      },
    ],
    faqs: [
      {
        question: "What websites do you build?",
        answer:
          "We build business websites, service pages and portfolio sites.",
      },
      {
        question: "Can you redesign an existing website?",
        answer:
          "Yes. Send your link and tell us what you want to keep or change.",
      },
      {
        question: "Will my website work on mobile devices?",
        answer:
          "Yes. We test layouts and interactions on mobile, tablet and desktop.",
      },
      {
        question: "Can you handle backend work and integrations?",
        answer:
          "Depending on the project, yes. We agree on the features, systems and scope before development.",
      },
      {
        question: "Do you offer maintenance after launch?",
        answer:
          "Yes, by agreement. We define the updates, support and costs for your site separately.",
      },
    ],
    cta: {
      headline: ["Planning a", "website?"],
      description:
        "Send your brief or a link to your current site.",
      label: "Send a Website Inquiry",
    },
    seo: {
      title: "Custom Web Design & Development | SolvingOdds",
      description:
        "Website design, redesign, UI/UX and custom frontend development for local businesses and agencies. Ask about white-label builds and project-specific integrations.",
    },
  },
  "social-media-services": {
    id: "service-02",
    number: "02",
    slug: "social-media-services",
    title: "Graphic Design & Social Media",
    shortTitle: "Graphic Design & Social Media",
    discipline: "GRAPHICS & CONTENT",
    eyebrow: "GRAPHIC DESIGN & SOCIAL MEDIA",
    heroHeadline: "Graphics and social media content.",
    heroLines: ["Graphics and", "social media", "content."],
    heroDescription:
      "We create branded visuals, plan content and manage posts for your business or agency clients.",
    heroImage: photo("social/hero-production", "Video production equipment in a modern studio"),
    heroPosition: "65% center",
    overview: {
      image: photo("overview-social-production", "Behind-the-scenes video production setup"),
      headline: "Keep your posts consistent.",
      description:
        "Get graphics, captions and a posting schedule that fit your brand and channels.",
      label: "Explore Design Services",
      capabilities: [
        "Graphic Design",
        "Social Media Design",
        "Branded Visual Content",
        "Content Creation & Planning",
        "Social Media Management",
      ],
    },
    introduction: {
      headline: ["A plan for", "your social channels."],
      description:
        "Share your brand guidelines, existing posts and upcoming announcements.",
      approach:
        "We agree on themes, formats and a review schedule. You can manage publishing yourself or include it in the project.",
      image: photo("social/introduction-planning", "Person preparing marketing plans on a laptop"),
    },
    offerings: [
      {
        title: "Social Media Management",
        description:
          "We organize approved posts and publish them on the channels we agree to manage.",
        image: photo("social/offering-management", "Person working with a content planner"),
      },
      {
        title: "Content Creation & Planning",
        description:
          "We plan topics, write captions and build a calendar around your business updates.",
        image: photo("social/offering-content", "Camera operator working on set"),
      },
      {
        title: "Graphic Design",
        description:
          "We create branded visual content, from service graphics to promotional announcements.",
        image: photo("social/offering-graphic-design", "Designer working at a computer"),
      },
      {
        title: "Social Media Design",
        description:
          "We adapt post layouts and templates to each platform so your text and images fit.",
        image: photo("social/offering-strategy", "Team discussing printed charts"),
      },
    ],
    process: [
      {
        title: "Review Your Brand",
        description:
          "Review your accounts, brand assets and audience.",
      },
      {
        title: "Plan Content",
        description:
          "Choose topics, formats and posting dates.",
      },
      {
        title: "Create & Review",
        description:
          "Share designs and captions for approval.",
      },
      {
        title: "Publish & Refine",
        description:
          "Publish agreed posts and adjust upcoming content with you.",
      },
    ],
    benefitsHeadline: ["What changes", "for your business."],
    benefits: [
      {
        title: "Recognizable graphics",
        description:
          "Customers see the same colors, typography and style across channels.",
      },
      {
        title: "Timely posts",
        description:
          "A calendar gives you time to prepare for launches and seasonal updates.",
      },
      {
        title: "Simpler approvals",
        description:
          "Review copy and graphics together before posts go live.",
      },
    ],
    faqs: [
      {
        question: "Can I order graphics only?",
        answer:
          "Yes. Send your brief, brand assets and the sizes you need.",
      },
      {
        question: "Can you create content for my existing accounts?",
        answer:
          "Yes. We review your current posts and use your existing brand assets.",
      },
      {
        question: "Can you manage ongoing social media posting?",
        answer:
          "Yes. We agree on channels, posting frequency and approvals upfront.",
      },
      {
        question: "Do you work with agencies?",
        answer:
          "Yes. We can supply white-label graphics and social posts under your agency’s brand.",
      },
      {
        question: "What should I send first?",
        answer:
          "Share your social profiles, a few sample posts and any upcoming dates.",
      },
    ],
    cta: {
      headline: ["Need graphics", "or social posts?"],
      description:
        "Tell us which channels you use and what you want to share.",
      label: "Send a Design Inquiry",
    },
    seo: {
      title: "Graphic Design & Social Media | SolvingOdds",
      description:
        "Graphic design, branded visuals, content planning and social media management for businesses and white-label agency projects.",
    },
  },

};

export const SERVICE_LIST = Object.values(SERVICES);
export const servicePath = (slug: string) => `/services/${slug}`;
export const serviceForHomeId = (id: string) =>
  SERVICE_LIST.find((service) => service.id === id);

export const SERVICES_OVERVIEW = {
  eyebrow: "OUR SERVICES",
  heroHeadline: "Websites, graphics & social media.",
  heroLines: ["Websites,", "graphics &", "social media."],
  description:
    "We build custom websites and create branded content for local businesses. Agencies can hire us under their own name.",
  image: photo("overview-team", "Team reviewing data on a laptop"),
  introduction:
    "Start with the work you need today. We can redesign a single page, build a site or plan a month of social posts.",
  process: [
    {
      title: "Discover",
      description:
        "Share your brief, audience and goals.",
    },
    {
      title: "Plan",
      description:
        "Agree on deliverables and review dates.",
    },
    {
      title: "Create",
      description:
        "Review designs, working pages or draft posts.",
    },
    {
      title: "Refine",
      description:
        "Approve revisions and receive the finished work.",
    },
  ],
  cta: {
    headline: ["Discuss your", "project."],
    description:
      "Share a brief or ask which service fits.",
    label: "Contact Us",
  },
  seo: {
    title: "Web Design, Graphic Design & Social Media | SolvingOdds",
    description:
      "Explore custom web development, graphic design and social media management from our founder-led studio for local businesses and white-label agency partners.",
  },
};
