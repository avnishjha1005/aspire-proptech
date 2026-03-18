export function OrganizationSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Aspire Proptech",
    url: "https://aspireprop.com",
    logo: "https://aspireprop.com/logo.png",
    description:
      "Strategic real estate sales, marketing, and consulting partner for residential developers in Bangalore.",
    address: {
      "@type": "PostalAddress",
      streetAddress: "3rd Floor, Brigade Gateway, Rajajinagar",
      addressLocality: "Bangalore",
      addressRegion: "Karnataka",
      postalCode: "560055",
      addressCountry: "IN",
    },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+91-98765-43210",
      contactType: "sales",
      email: "hello@aspireproptech.com",
    },
    sameAs: [
      "https://www.linkedin.com/company/aspire-proptech",
      "https://www.instagram.com/aspireproptech",
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export function LocalBusinessSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: "Aspire Proptech",
    image: "https://aspireprop.com/og-image.jpg",
    url: "https://aspireprop.com",
    telephone: "+91-98765-43210",
    email: "hello@aspireproptech.com",
    address: {
      "@type": "PostalAddress",
      streetAddress: "3rd Floor, Brigade Gateway, Rajajinagar",
      addressLocality: "Bangalore",
      addressRegion: "Karnataka",
      postalCode: "560055",
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 12.9906,
      longitude: 77.5527,
    },
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "09:30",
      closes: "18:30",
    },
    priceRange: "$$",
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export function BlogPostSchema({
  title,
  description,
  date,
  author,
  url,
}: {
  title: string;
  description: string;
  date: string;
  author: string;
  url: string;
}) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: title,
    description,
    datePublished: date,
    author: {
      "@type": "Person",
      name: author,
    },
    publisher: {
      "@type": "Organization",
      name: "Aspire Proptech",
      url: "https://aspireprop.com",
    },
    url,
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
