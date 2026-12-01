import { EditorialTag } from "@/components/ui/EditorialTag";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Privacy Policy | SolvingOdds",
  description: "How SolvingOdds uses information from website inquiries and how to contact the studio about privacy.",
  path: "/privacy-policy",
});

const sections = [
  {
    title: "Information you share",
    text: "The contact form asks for your name, email address, the service you are interested in, and a message. You can also provide a company or organization name. Please leave out passwords, payment details, and sensitive personal information.",
  },
  {
    title: "How we use inquiry information",
    text: "We use your inquiry to understand what you need, reply to you, and discuss potential work. If you email us directly, we receive the information you include in that email.",
  },
  {
    title: "Service providers and sharing",
    text: "Web3Forms processes the details you submit and forwards them to our inquiry inbox. Vercel hosts the website. Your browser requests typefaces from Google Fonts. Hosting and font requests can include technical information such as your IP address and browser details. External portfolio sites have their own privacy practices.",
  },
  {
    title: "Retention and privacy requests",
    text: "An inquiry can be held in the studio’s email inbox and in Web3Forms. To ask how long an inquiry is kept, request a correction or deletion, or ask another privacy question, email saim@solvingodds.com. Include enough context for us to identify your inquiry.",
  },
];

export default function PrivacyPolicy() {
  return (
    <>
      <section data-surface="dark" className="bg-[#151817] pt-32 pb-16 text-white sm:pt-40 sm:pb-20">
        <div className="so-container">
          <EditorialTag tone="dark">SOLVINGODDS</EditorialTag>
          <h1 className="heading-section mt-8">Privacy Policy</h1>
          <p className="type-lead mt-6 max-w-2xl text-white/82">
            How SolvingOdds handles information you share when visiting this site or contacting the studio.
          </p>
        </div>
      </section>
      <section data-surface="light" className="so-section service-light" aria-label="Privacy practices">
        <div className="so-container">
          <div className="max-w-3xl space-y-10">
            {sections.map(({ title, text }) => (
              <div key={title}>
                <h2 className="font-display text-2xl font-semibold tracking-tight">{title}</h2>
                <p className="service-prose mt-3">{text}</p>
              </div>
            ))}
            <a className="editorial-link inline-block font-semibold" href="mailto:saim@solvingodds.com">
              saim@solvingodds.com
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
