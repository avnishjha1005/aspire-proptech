import type { Metadata } from "next";
import { DM_Sans, Playfair_Display } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { WhatsAppButton } from "@/components/WhatsAppButton";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const playfairDisplay = Playfair_Display({
  variable: "--font-playfair-display",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
});

export const metadata: Metadata = {
  title: "Aspire Proptech — Strategic Real Estate Marketing & Sales",
  description:
    "Aspire Proptech is Bangalore's trusted sales, marketing, and consulting partner for residential real estate developers and landowners.",
  keywords: [
    "real estate marketing",
    "Bangalore",
    "property sales",
    "developer marketing",
    "residential projects",
  ],
  openGraph: {
    title: "Aspire Proptech — Strategic Real Estate Marketing & Sales",
    description:
      "We launch real estate brands. Sales, marketing, and consulting for residential projects in Bangalore.",
    url: "https://aspireprop.com",
    siteName: "Aspire Proptech",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${dmSans.variable} ${playfairDisplay.variable} font-sans antialiased`}
      >
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:bg-gold focus:text-navy focus:px-4 focus:py-2 focus:rounded"
        >
          Skip to main content
        </a>
        <Navbar />
        <main id="main-content" className="pt-[60px]">{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
