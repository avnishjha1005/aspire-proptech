import { Metadata } from "next";
import { SectionLabel } from "@/components/SectionLabel";
import { InquiryForm } from "@/components/InquiryForm";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with Aspire Proptech. Whether you're planning a new project launch or looking to accelerate sales, we'd love to hear from you.",
  openGraph: {
    title: "Contact Aspire Proptech",
    description:
      "Reach out to discuss your real estate marketing needs. Office in Rajajinagar, Bangalore.",
    url: "https://aspireprop.com/contact",
  },
};

export default function ContactPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-navy flex flex-col items-center justify-center px-6 py-20 md:px-20 md:py-28 lg:py-32">
        <div className="flex flex-col items-center gap-6 md:gap-8 max-w-[900px]">
          <SectionLabel>Contact Us</SectionLabel>
          <h1 className="font-serif text-4xl md:text-5xl lg:text-[64px] font-bold text-white text-center leading-[1.1] tracking-tight">
            Get in Touch
          </h1>
          <p className="text-base md:text-lg text-white/50 text-center leading-relaxed max-w-[640px]">
            Whether you&apos;re planning a new project launch or looking to
            accelerate sales on an existing one, we&apos;d love to hear from you.
          </p>
        </div>
      </section>

      {/* Form + Contact Details */}
      <section className="bg-cream px-6 py-16 md:px-20 md:py-24">
        <div className="max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16">
          {/* Left — Inquiry Form */}
          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-3">
              <SectionLabel>Send an Inquiry</SectionLabel>
              <h2 className="font-serif text-2xl md:text-3xl font-bold text-navy leading-tight">
                Tell us about your project.
              </h2>
              <p className="text-muted text-base leading-relaxed">
                Fill out the form below and our team will get back to you within
                24 hours.
              </p>
            </div>
            <InquiryForm />
          </div>

          {/* Right — Contact Details */}
          <div className="flex flex-col gap-10">
            <div className="flex flex-col gap-6">
              <SectionLabel>Contact Details</SectionLabel>

              {/* Phone */}
              <div className="flex items-start gap-4">
                <div
                  className="w-10 h-10 rounded-sm bg-gold/10 flex items-center justify-center flex-shrink-0"
                  aria-hidden="true"
                >
                  <svg
                    className="w-5 h-5 text-gold"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z"
                    />
                  </svg>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-sm font-medium text-charcoal">
                    Phone
                  </span>
                  <a
                    href="tel:+919876543210"
                    className="text-muted text-base hover:text-gold transition-colors"
                    aria-label="Call us at +91 98765 43210"
                  >
                    +91 98765 43210
                  </a>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start gap-4">
                <div
                  className="w-10 h-10 rounded-sm bg-gold/10 flex items-center justify-center flex-shrink-0"
                  aria-hidden="true"
                >
                  <svg
                    className="w-5 h-5 text-gold"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75"
                    />
                  </svg>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-sm font-medium text-charcoal">
                    Email
                  </span>
                  <a
                    href="mailto:hello@aspireproptech.com"
                    className="text-muted text-base hover:text-gold transition-colors"
                    aria-label="Email us at hello@aspireproptech.com"
                  >
                    hello@aspireproptech.com
                  </a>
                </div>
              </div>

              {/* Address */}
              <div className="flex items-start gap-4">
                <div
                  className="w-10 h-10 rounded-sm bg-gold/10 flex items-center justify-center flex-shrink-0"
                  aria-hidden="true"
                >
                  <svg
                    className="w-5 h-5 text-gold"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z"
                    />
                  </svg>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-sm font-medium text-charcoal">
                    Office
                  </span>
                  <address className="text-muted text-base not-italic leading-relaxed">
                    Aspire Proptech
                    <br />
                    3rd Floor, Brigade Gateway
                    <br />
                    Rajajinagar, Bangalore 560055
                  </address>
                </div>
              </div>

              {/* Office Hours */}
              <div className="flex items-start gap-4">
                <div
                  className="w-10 h-10 rounded-sm bg-gold/10 flex items-center justify-center flex-shrink-0"
                  aria-hidden="true"
                >
                  <svg
                    className="w-5 h-5 text-gold"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-sm font-medium text-charcoal">
                    Office Hours
                  </span>
                  <p className="text-muted text-base leading-relaxed">
                    Mon – Sat: 9:30 AM – 6:30 PM
                    <br />
                    Sunday: Closed
                  </p>
                </div>
              </div>
            </div>

            {/* Google Maps Embed */}
            <div className="flex flex-col gap-3">
              <SectionLabel>Find Us</SectionLabel>
              <div className="w-full aspect-[4/3] rounded-sm overflow-hidden border border-sand">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3887.5!2d77.5527!3d12.9906!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae3d9d7c4e1f7b%3A0x1!2sBrigade%20Gateway%2C%20Rajajinagar%2C%20Bangalore!5e0!3m2!1sen!2sin!4v1"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Aspire Proptech office location - Brigade Gateway, Rajajinagar, Bangalore"
                  className="w-full h-full"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
