export type ContactServiceValue =
  | "web-design-development"
  | "social-media-services"
  | "multiple-services"
  | "general-inquiry";

export interface ContactServiceOption {
  value: ContactServiceValue;
  label: string;
}

export const CONTACT_SERVICE_OPTIONS: ContactServiceOption[] = [
  {
    value: "web-design-development",
    label: "Web Design & Development",
  },
  {
    value: "social-media-services",
    label: "Graphic Design & Social Media",
  },
  {
    value: "multiple-services",
    label: "Multiple Services",
  },
  {
    value: "general-inquiry",
    label: "General Inquiry",
  },
];

const QUERY_SERVICE_ALIASES: Record<string, ContactServiceValue> = {
  "web-design-development": "web-design-development",
  "web-design": "web-design-development",
  "web-development": "web-design-development",
  web: "web-design-development",
  "service-01": "web-design-development",
  "social-media-services": "social-media-services",
  "social-media": "social-media-services",
  social: "social-media-services",
  "service-02": "social-media-services",
  "multiple-services": "multiple-services",
  multiple: "multiple-services",
  "general-inquiry": "general-inquiry",
  general: "general-inquiry",
};

export function resolveServiceFromQuery(
  rawValue: string | null | undefined,
): ContactServiceValue | "" {
  if (!rawValue) return "";
  const normalized = rawValue.trim().toLowerCase();
  return Object.prototype.hasOwnProperty.call(QUERY_SERVICE_ALIASES, normalized) ? QUERY_SERVICE_ALIASES[normalized] : "";
}

export function getServiceLabelByValue(value: ContactServiceValue): string {
  return (
    CONTACT_SERVICE_OPTIONS.find((option) => option.value === value)?.label ??
    value
  );
}

export function contactPath(service?: ContactServiceValue | string): string {
  const resolved = resolveServiceFromQuery(service);
  return resolved ? `/contact?service=${encodeURIComponent(resolved)}` : "/contact";
}

export const CONTACT_PAGE = {
  seo: {
    title: "Contact the Studio | SolvingOdds",
    description:
      "Contact SolvingOdds about a local business website, graphic design, social media management or white-label design and development for your agency.",
  },
  hero: {
    eyebrow: "GET IN TOUCH",
    headlineLines: ["Contact", "SolvingOdds."],
    description:
      "Send our founder a project brief or ask about white-label support.",
  },
  form: {
    eyebrow: "PROJECT INQUIRY",
    heading: "Tell us about your project.",
    description:
      "Include your goals and any deadlines.",
    submitLabel: "Send Inquiry",
    submittingLabel: "Sending Inquiry...",
    privacyNotice:
      "Please do not include passwords, payment information, or other sensitive personal information in your inquiry.",
  },
  faq: {
    eyebrow: "BEFORE YOU REACH OUT",
    headlineLines: ["Inquiry", "Questions."],
    description:
      "Here’s what to include in your message.",
    items: [
      {
        question: "What information should I include in my inquiry?",
        answer:
          "Describe your business, what you need and your timeline. Include any relevant website or social links.",
      },
      {
        question: "Can I inquire about more than one service?",
        answer:
          "Yes. Choose Multiple Services and list the work you need.",
      },
      {
        question: "Can I discuss a website redesign?",
        answer:
          "Yes. Select Web Design & Development and tell us what you’d change about your current site.",
      },
      {
        question: "What happens after I send an inquiry?",
        answer: "Our founder reviews your inquiry and replies by email to discuss next steps.",
      },
    ],
  },
};
