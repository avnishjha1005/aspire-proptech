import type { Metadata } from "next";
import { DM_Sans, Playfair_Display } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { ScrollProgress } from "@/components/ScrollProgress";
import { BackToTop } from "@/components/BackToTop";
import { AnalyticsProvider } from "@/components/Analytics";
import { OrganizationSchema, LocalBusinessSchema } from "@/components/StructuredData";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const playfairDisplay = Playfair_Display({
  variable: "--font-playfair-display",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://aspireprop.com"),
  title: {
    default: "Aspire Proptech — Strategic Real Estate Marketing & Sales",
    template: "%s | Aspire Proptech",
  },
  description:
    "Aspire Proptech is Bangalore's trusted sales, marketing, and consulting partner for residential real estate developers and landowners. 25+ projects delivered, 2000+ units sold.",
  keywords: [
    "real estate marketing Bangalore",
    "property sales consulting",
    "developer marketing partner",
    "residential project launch",
    "real estate branding",
    "lead generation real estate",
    "Aspire Proptech",
  ],
  authors: [{ name: "Aspire Proptech" }],
  creator: "Aspire Proptech",
  openGraph: {
    title: "Aspire Proptech — Strategic Real Estate Marketing & Sales",
    description:
      "We launch real estate brands. Sales, marketing, and consulting for residential projects in Bangalore.",
    url: "https://aspireprop.com",
    siteName: "Aspire Proptech",
    type: "website",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "Aspire Proptech — Strategic Real Estate Marketing & Sales",
    description:
      "We launch real estate brands. Sales, marketing, and consulting for residential projects in Bangalore.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GSC_VERIFICATION,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <OrganizationSchema />
        <LocalBusinessSchema />
      </head>
      <body
        className={`${dmSans.variable} ${playfairDisplay.variable} font-sans antialiased`}
      >
        <AnalyticsProvider />
        <ScrollProgress />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[70] focus:bg-gold focus:text-navy focus:px-4 focus:py-2 focus:rounded focus:font-semibold"
        >
          Skip to main content
        </a>
        <Navbar />
        <main id="main-content" className="pt-[60px]">
          {children}
        </main>
        <Footer />
        <WhatsAppButton />
        <BackToTop />
      </body>
    </html>
  );
}
