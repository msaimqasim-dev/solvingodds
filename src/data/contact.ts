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
    label: "Social Media & Creative Services",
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
    title: "Contact Us | SolvingOdds",
    description:
      "Talk to SolvingOdds about a website build, redesign, or social media and creative project.",
  },
  hero: {
    eyebrow: "GET IN TOUCH",
    headlineLines: ["Good things start", "with a conversation."],
    description:
      "Tell us about the website you want to build or redesign, or the creative work your brand needs.",
  },
  form: {
    eyebrow: "PROJECT INQUIRY",
    heading: "Tell us about your project.",
    description:
      "Share a few details, and we'll have a better understanding of how we can help.",
    submitLabel: "Send Inquiry",
    submittingLabel: "Sending Inquiry...",
    privacyNotice:
      "Please do not include passwords, payment information, or other sensitive personal information in your inquiry.",
  },
  faq: {
    eyebrow: "BEFORE YOU REACH OUT",
    headlineLines: ["Helpful details", "before you write."],
    description:
      "Quick answers to help you share the right context when starting an inquiry.",
    items: [
      {
        question: "What information should I include in my inquiry?",
        answer:
          "Share which service you are interested in, a short overview of your business, and what you would like to accomplish. If you already have a website or active social accounts relevant to the request, you are welcome to mention them.",
      },
      {
        question: "Can I inquire about more than one service?",
        answer:
          "Yes. Choose Multiple Services in the form dropdown and briefly note which combination of web design and development and social media and creative services you would like to discuss.",
      },
      {
        question: "Can I discuss a website redesign?",
        answer:
          "Yes. Select Web Design & Development, include your current website URL if available, and describe what is not working today or what you would like the redesigned website to achieve.",
      },
      {
        question: "What happens after I send an inquiry?",
        answer: "We review what you share and use your reply address to discuss the project and agree on a practical next step.",
      },
    ],
  },
};
