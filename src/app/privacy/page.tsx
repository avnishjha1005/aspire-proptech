import { Metadata } from "next";
import { SectionLabel } from "@/components/SectionLabel";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Aspire Proptech's privacy policy — how we collect, use, and protect your information.",
  robots: {
    index: false,
  },
};

const sections = [
  {
    title: "Information We Collect",
    content: `When you interact with our website, submit an inquiry form, or communicate with us via email or phone, we may collect the following information:

- Full name
- Email address
- Phone number
- Company or builder name
- Project details and requirements
- Any additional information you choose to share in your message

We also automatically collect certain technical data when you visit our website, including your IP address, browser type, device information, and pages visited. This data is collected through cookies and similar technologies.`,
  },
  {
    title: "How We Use Your Information",
    content: `We use the information we collect for the following purposes:

- To respond to your inquiries and provide requested services
- To communicate with you about our services, projects, and industry insights
- To improve our website experience and service offerings
- To comply with legal obligations and protect our legitimate business interests
- To send you marketing communications (only with your consent, and you may opt out at any time)`,
  },
  {
    title: "Data Sharing & Disclosure",
    content: `We do not sell, trade, or rent your personal information to third parties. We may share your data with:

- Trusted service providers who assist us in operating our website and conducting our business, subject to confidentiality agreements
- Legal or regulatory authorities when required by law or to protect our rights
- Professional advisors such as lawyers, auditors, and accountants as necessary`,
  },
  {
    title: "Data Security",
    content: `We implement reasonable technical and organizational measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. However, no method of transmission over the internet or electronic storage is completely secure, and we cannot guarantee absolute security.`,
  },
  {
    title: "Cookies & Tracking",
    content: `Our website uses cookies and similar tracking technologies to enhance your browsing experience, analyze website traffic, and understand where our visitors come from. You can control cookie preferences through your browser settings. Disabling cookies may affect certain features of our website.`,
  },
  {
    title: "Your Rights",
    content: `Depending on your jurisdiction, you may have the following rights regarding your personal data:

- The right to access the personal data we hold about you
- The right to request correction of inaccurate or incomplete data
- The right to request deletion of your personal data
- The right to withdraw consent for marketing communications
- The right to data portability

To exercise any of these rights, please contact us using the details provided below.`,
  },
  {
    title: "Third-Party Links",
    content: `Our website may contain links to third-party websites. We are not responsible for the privacy practices or content of these external sites. We encourage you to review the privacy policies of any third-party websites you visit.`,
  },
  {
    title: "Changes to This Policy",
    content: `We may update this Privacy Policy from time to time to reflect changes in our practices or applicable laws. Any updates will be posted on this page with a revised effective date. We encourage you to review this policy periodically.`,
  },
  {
    title: "Contact Us",
    content: `If you have any questions or concerns about this Privacy Policy or our data practices, please contact us at:

Aspire Proptech
3rd Floor, Brigade Gateway, Rajajinagar, Bangalore 560055
Email: hello@aspireproptech.com
Phone: +91 98765 43210`,
  },
];

export default function PrivacyPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-navy flex flex-col items-center justify-center px-6 py-20 md:px-20 md:py-28 lg:py-32">
        <div className="flex flex-col items-center gap-6 md:gap-8 max-w-[900px]">
          <SectionLabel>Legal</SectionLabel>
          <h1 className="font-serif text-4xl md:text-5xl lg:text-[64px] font-bold text-white text-center leading-[1.1] tracking-tight">
            Privacy Policy
          </h1>
          <p className="text-base md:text-lg text-white/50 text-center leading-relaxed max-w-[640px]">
            Your privacy matters to us. This policy explains how we collect,
            use, and protect your information.
          </p>
        </div>
      </section>

      {/* Policy Content */}
      <section className="bg-cream px-6 py-16 md:px-20 md:py-24">
        <div className="max-w-[800px] mx-auto">
          <p className="text-sm text-muted mb-12">
            <strong className="text-charcoal">Effective Date:</strong> January
            1, 2026
          </p>

          <div className="flex flex-col gap-12" role="article" aria-label="Privacy Policy">
            {sections.map((section, index) => (
              <div key={section.title} className="flex flex-col gap-4">
                <h2 className="font-serif text-xl md:text-2xl font-bold text-navy leading-tight">
                  {index + 1}. {section.title}
                </h2>
                <div className="text-muted text-base leading-relaxed whitespace-pre-line">
                  {section.content}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
