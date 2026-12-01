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
    discipline: "DIGITAL EXPERIENCES",
    eyebrow: "WEB DESIGN & DEVELOPMENT",
    heroHeadline: "Web experiences that work beautifully.",
    heroLines: ["Web experiences", "that work", "beautifully."],
    heroDescription:
      "We design and develop modern websites that bring together thoughtful visuals, intuitive user experiences, and dependable functionality.",
    heroImage: photo("web/hero-developer", "Developer working at a curved monitor"),
    heroPosition: "60% center",
    overview: {
      image: photo("overview-web-development", "Laptop displaying code in a modern workspace"),
      headline: "Digital experiences built with purpose.",
      description:
        "Thoughtfully designed and developed websites that combine clear user experiences, responsive layouts, and modern functionality.",
      label: "Explore Web Services",
      capabilities: [
        "Website Design & Redesign",
        "Website Development",
        "Responsive Web Experiences",
        "UI/UX Design",
      ],
    },
    introduction: {
      headline: ["More than a website.", "A considered experience."],
      description:
        "Your website is where people get to know your business. We bring structure, design, and development together to make that experience clear, useful, and unmistakably yours.",
      approach:
        "We start with your audience, content, and business goals, then shape a digital experience around them. From the first navigation sketch to the final responsive build, every decision has a purpose.",
      image: photo("web/introduction-laptop", "People reviewing a business plan on a laptop"),
    },
    offerings: [
      {
        title: "Website Design & Redesign",
        description:
          "New websites and redesigns built around your brand identity, content, and business goals. We develop layouts, typography, and visual direction that help visitors understand your business and find their next step.",
        image: photo("web/offering-website-design", "Design workspace with color swatches"),
      },
      {
        title: "Website Development",
        description:
          "Development of modern, functional websites with maintainable code and responsive layouts. We translate the agreed design into a working experience with considered navigation and the functionality your project requires.",
        image: photo("web/offering-development", "People pointing at code on a laptop screen"),
      },
      {
        title: "Responsive Web Experiences",
        description:
          "Websites designed to deliver a consistent experience across desktop, tablet, and mobile devices. Content, imagery, and interactions adapt to the screen rather than simply shrinking a desktop layout.",
        image: photo("web/offering-responsive", "Laptop and smartphone in a modern workspace"),
      },
      {
        title: "UI/UX Design",
        description:
          "Thoughtful interfaces, intuitive navigation, and clear content structures that make websites easier to use. We consider user journeys and important actions so the experience stays focused and understandable.",
        image: photo("web/offering-ui-ux", "Person designing on a tablet with a stylus"),
      },
    ],
    process: [
      {
        title: "Discover",
        description:
          "Understand your audience, brand, existing content, and what the website needs to achieve.",
      },
      {
        title: "Structure & Design",
        description:
          "Map the content, define user journeys, and establish the visual direction together.",
      },
      {
        title: "Develop",
        description:
          "Build responsive layouts and the agreed functionality with a maintainable foundation.",
      },
      {
        title: "Test & Refine",
        description:
          "Review across screen sizes, test key interactions, and refine the details before handover.",
      },
    ],
    benefitsHeadline: ["Thoughtful design.", "Everyday usefulness."],
    benefits: [
      {
        title: "A clearer first impression",
        description:
          "A coherent visual identity and content hierarchy help people understand who you are and what you offer.",
      },
      {
        title: "Easier to find the next step",
        description:
          "Considered navigation and clear calls to action make exploring your services and getting in touch more straightforward.",
      },
      {
        title: "Built for real-world use",
        description:
          "Responsive layouts and maintainable development give your website a practical foundation as your needs change.",
      },
    ],
    faqs: [
      {
        question: "What types of websites can SolvingOdds build?",
        answer:
          "We design and develop business and service-led websites. We discuss your content, functionality, and audience before defining the right scope.",
      },
      {
        question: "Can you redesign an existing website?",
        answer:
          "Yes. We can review an existing website and plan a redesign around your current goals, content, brand, and functionality. What can be retained depends on the existing setup.",
      },
      {
        question: "Will my website work on mobile devices?",
        answer:
          "Yes. Responsive layouts are part of our web design and development approach, with content and interactions considered across desktop, tablet, and mobile screens.",
      },
      {
        question: "Can you help with both design and development?",
        answer:
          "Yes. We offer both website design and website development, alongside UI/UX design and responsive web experiences. These can be coordinated as one engagement.",
      },
      {
        question: "How do we start a website project?",
        answer:
          "Start with a conversation about your business, audience, existing website if you have one, and what you want to create. We then define the requirements and practical next steps together.",
      },
    ],
    cta: {
      headline: ["Have a website in mind?", "Let's build it."],
      description:
        "Tell us what your website needs to do. We will help you find a clear direction for the design, development, and experience.",
      label: "Discuss Your Website",
    },
    seo: {
      title: "Web Design & Development | SolvingOdds",
      description:
        "Website design and redesign, modern web development, responsive web experiences, and UI/UX design built around your business by SolvingOdds.",
    },
  },
  "social-media-services": {
    id: "service-02",
    number: "02",
    slug: "social-media-services",
    title: "Social Media & Creative Services",
    shortTitle: "Social Media & Creative Services",
    discipline: "BRAND COMMUNICATION",
    eyebrow: "SOCIAL MEDIA & CREATIVE SERVICES",
    heroHeadline: "Make your brand part of the conversation.",
    heroLines: ["Make your brand", "part of the", "conversation."],
    heroDescription:
      "We help businesses create, manage, and maintain a consistent social media presence through thoughtful content, creative design, and structured account management.",
    heroImage: photo("social/hero-production", "Video production equipment in a modern studio"),
    heroPosition: "65% center",
    overview: {
      image: photo("overview-social-production", "Behind-the-scenes video production setup"),
      headline: "A stronger presence starts with a clear strategy.",
      description:
        "Social media management, creative content, and visual communication that help businesses maintain a consistent and engaging presence.",
      label: "Explore Social Media & Creative Services",
      capabilities: [
        "Social Media Management",
        "Content Creation & Strategy",
        "Graphic Design",
        "Social Media Design",
      ],
    },
    introduction: {
      headline: ["A clear voice.", "A consistent presence."],
      description:
        "Showing up online should feel like an extension of your business. We connect content planning, creative execution, and account management to give your social presence a considered direction.",
      approach:
        "We get to know your brand and audience before creating content themes and a practical workflow. Ideas, visuals, reviews, and publishing are organized around a shared understanding of your goals.",
      image: photo("social/introduction-planning", "Person preparing marketing plans on a laptop"),
    },
    offerings: [
      {
        title: "Social Media Management",
        description:
          "Support with organizing, managing, and maintaining business social media accounts. We establish a practical posting and review workflow so your communication stays coordinated and consistent.",
        image: photo("social/offering-management", "Person working with a content planner"),
      },
      {
        title: "Content Creation & Strategy",
        description:
          "Social media content designed to communicate your message and support a consistent brand presence. We shape content ideas, copy, and visual direction around your audience and agreed content themes.",
        image: photo("social/offering-content", "Camera operator working on set"),
      },
      {
        title: "Graphic Design",
        description:
          "Branded graphics and visual content created for social media platforms. Layouts, typography, and imagery work together to make posts recognizable and appropriate for each format.",
        image: photo("social/offering-graphic-design", "Designer working at a computer"),
      },
      {
        title: "Social Media Design",
        description:
          "We design recognizable post layouts and visual templates that fit your brand and the platforms you use.",
        image: photo("social/offering-strategy", "Team discussing printed charts"),
      },
    ],
    process: [
      {
        title: "Understand the Brand",
        description:
          "Get to know your business, voice, audience, existing accounts, and communication goals.",
      },
      {
        title: "Plan Content",
        description:
          "Define content themes, creative direction, and a posting approach that fits your needs.",
      },
      {
        title: "Create & Review",
        description:
          "Develop copy and visuals, then review the content together before publication.",
      },
      {
        title: "Publish & Refine",
        description:
          "Coordinate agreed publishing, review the work, and refine the direction as needs evolve.",
      },
    ],
    benefitsHeadline: ["Less disconnected.", "More unmistakably you."],
    benefits: [
      {
        title: "One recognizable brand voice",
        description:
          "Consistent visual direction and communication help your social presence feel connected to the business behind it.",
      },
      {
        title: "Purpose behind every post",
        description:
          "Defined content themes make it easier to communicate useful messages instead of creating isolated posts without direction.",
      },
      {
        title: "A more organized workflow",
        description:
          "A structured approach to planning, reviews, and publishing gives everyone a clearer understanding of what happens next.",
      },
    ],
    faqs: [
      {
        question: "What social media and creative services do you provide?",
        answer:
          "Our services include social media management, content creation, graphic design, and social media strategy. We can combine these around the needs of your business.",
      },
      {
        question: "Can you create content for my existing accounts?",
        answer:
          "Yes. We can work with your existing business accounts and brand assets. We first review your current content and agree on a direction, formats, and review process.",
      },
      {
        question: "Can you manage ongoing social media posting?",
        answer:
          "Yes. Social media management can include organizing and maintaining ongoing posting. Platforms, responsibilities, and the publishing approach are agreed as part of the scope.",
      },
      {
        question: "Do you provide branded graphics?",
        answer:
          "Yes. We design social media graphics and visual content around your brand identity, message, and the formats required for the agreed platforms.",
      },
      {
        question: "How does the social media process begin?",
        answer:
          "We start by understanding your business, brand voice, audience, and current accounts. From there, we define content priorities and a practical plan for creating, reviewing, and publishing.",
      },
    ],
    cta: {
      headline: ["Let's create a stronger", "social presence."],
      description:
        "Bring us your brand, your ideas, and what you want to say. Let's give your social media a thoughtful, consistent direction.",
      label: "Discuss Your Social Presence",
    },
    seo: {
      title: "Social Media & Creative Services | SolvingOdds",
      description:
        "Social media management, content creation, branded graphic design, and social media strategy for a consistent business presence with SolvingOdds.",
    },
  },

};

export const SERVICE_LIST = Object.values(SERVICES);
export const servicePath = (slug: string) => `/services/${slug}`;
export const serviceForHomeId = (id: string) =>
  SERVICE_LIST.find((service) => service.id === id);

export const SERVICES_OVERVIEW = {
  eyebrow: "OUR EXPERTISE",
  heroHeadline: "Different challenges. One place for solutions.",
  heroLines: ["Different challenges.", "One place for", "solutions."],
  description:
    "We design and develop modern websites and create purposeful social content for businesses that want a clearer digital presence.",
  image: photo("overview-team", "Team reviewing data on a laptop"),
  introduction:
    "A website that feels right. A social presence with direction. Work with us on either discipline or bring both together around one clear goal.",
  process: [
    {
      title: "Discover",
      description:
        "Understand your business, current challenges, and what you want to achieve.",
    },
    {
      title: "Plan",
      description:
        "Define a focused direction, the scope of support, and practical next steps.",
    },
    {
      title: "Execute",
      description:
        "Bring the plan to life through thoughtful design, development, and creative work.",
    },
    {
      title: "Refine",
      description:
        "Review the work together, make improvements, and support what comes next.",
    },
  ],
  cta: {
    headline: ["Let's work on", "what's next."],
    description:
      "Tell us about your goals, and let's explore how SolvingOdds can support your business.",
    label: "Start a Conversation",
  },
  seo: {
    title: "Web Design & Creative Services | SolvingOdds",
    description:
      "Explore website design, redesign, development, and social media and creative services from SolvingOdds.",
  },
};
