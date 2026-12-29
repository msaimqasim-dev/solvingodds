import { EditorialTag } from "@/components/ui/EditorialTag";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Privacy Policy | SolvingOdds",
  description: "How SolvingOdds handles business inquiries, uses service providers, and responds to privacy requests.",
  path: "/privacy-policy",
});

const sections = [
  {
    title: "Information you share",
    text: "The contact form collects your name, email address, the service you’re interested in, and your message. The company or organization field is optional. When you email us directly or discuss a project with us, we receive the contact details, correspondence, and any project materials you choose to share. Please leave out passwords, payment details, and sensitive personal information.",
  },
  {
    title: "How we use information",
    text: "We use this information to respond to inquiries, discuss project requirements and proposals, deliver agreed services, and follow up about ongoing work.",
  },
  {
    title: "Business outreach",
    text: "When we reach out to businesses about relevant studio services, we may use professional contact details available on company websites, business directories, or other public professional sources. These can include a name, role, business name, or work email address. Any outreach is subject to applicable rules. You can ask us to stop sending you marketing communications at any time.",
  },
  {
    title: "Service providers",
    text: (
      <>
        <a className="underline underline-offset-2" href="https://web3forms.com/privacy">Web3Forms</a> processes contact form submissions and forwards them to our inquiry inbox.{" "}
        <a className="underline underline-offset-2" href="https://support.titan.email/hc/en-us/articles/360038535773-Titan-Privacy-Policy">Titan</a> provides our business email.{" "}
        <a className="underline underline-offset-2" href="https://vercel.com/legal/privacy-policy">Vercel</a> hosts the site and processes requests needed to serve it. Your browser also makes requests to{" "}
        <a className="underline underline-offset-2" href="https://developers.google.com/fonts/faq/privacy">Google Fonts</a> to load typefaces. Hosting and font requests can include technical information such as your IP address and browser details.{" "}
        If you choose to book a discovery call, Calendly opens in a new tab and processes the details you enter to schedule the meeting. See{" "}
        <a className="underline underline-offset-2" href="https://calendly.com/legal/privacy-notice" target="_blank" rel="noopener noreferrer">Calendly’s Privacy Notice</a>.
      </>
    ),
  },
  {
    title: "Sharing, access, and security",
    text: "We share information with the providers above where needed to run the site and handle communications. We may also disclose information when legally required. We aim to limit access to people authorized to handle inquiries or deliver work. We use HTTPS for the site and the contact form to protect information in transit.",
  },
  {
    title: "How long we keep information",
    text: "We keep records as needed for legitimate business purposes, such as responding to inquiries, delivering work, and maintaining project records, and to meet applicable obligations. Inquiry information may also be held by our email and form providers under their own retention practices.",
  },
  {
    title: "Cookies, analytics, and external links",
    text: "This website does not set its own cookies or run an analytics script. It makes requests to the providers listed above. External sites, including portfolio demos, may use cookies or analytics and follow their own privacy practices.",
  },
  {
    title: "Privacy requests",
    text: "Email us to request access to, correction of, or deletion of your information, or to opt out of future marketing communications. Include enough context for us to identify the relevant inquiry or correspondence.",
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
          <p className="mt-4 text-sm text-[#A8AEA8]">
            Last updated <time dateTime="2026-12-02">December 2, 2026</time>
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
