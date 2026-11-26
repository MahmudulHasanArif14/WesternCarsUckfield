import {
  allCategories,
  business,
  services,
  towns,
  type Town,
} from "./business";

const ORG_ID = `${business.url}#organization`;

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": ["TaxiService", "LocalBusiness"],
    "@id": ORG_ID,
    name: business.name,
    description: `Taxi service in Uckfield and the surrounding local area, including journeys to Gatwick Airport. Available ${business.hours}.`,
    url: business.url,
    sameAs: [
      business.googleProfileUrl,
      business.facebookUrl,
      business.trustpilotUrl,
    ],
    hasMap: business.mapUrl,
    telephone: business.phoneHref.replace("tel:", ""),
    logo: {
      "@type": "ImageObject",
      url: `${business.url}logo.png`,
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: business.addressLocality,
      addressRegion: business.addressRegion,
      addressCountry: "GB",
    },
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      opens: "00:00",
      closes: "23:59",
    },
    areaServed: {
      "@type": "City",
      name: business.base,
    },
    knowsAbout: allCategories,
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Taxi services",
      itemListElement: services.map((service) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: service.name,
          description: service.summary,
          url: `${business.url}services/${service.slug}`,
        },
      })),
    },
    potentialAction: {
      "@type": "ReserveAction",
      name: "Book a taxi online",
      target: {
        "@type": "EntryPoint",
        urlTemplate: business.bookingUrl,
        actionPlatform: [
          "https://schema.org/DesktopWebPlatform",
          "https://schema.org/MobileWebPlatform",
        ],
      },
    },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: business.phoneHref.replace("tel:", ""),
      contactType: "reservations",
      availableLanguage: "English",
      areaServed: "GB",
      hoursAvailable: {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "00:00",
        closes: "23:59",
      },
    },
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${business.url}#website`,
    name: business.name,
    url: business.url,
    inLanguage: "en-GB",
    publisher: { "@id": ORG_ID },
  };
}

export function serviceSchema(slug: string, name: string, summary: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description: summary,
    url: `${business.url}services/${slug}`,
    serviceType: name,
    provider: { "@id": ORG_ID },
    areaServed: {
      "@type": "City",
      name: business.base,
    },
    availableChannel: {
      "@type": "ServiceChannel",
      servicePhone: {
        "@type": "ContactPoint",
        telephone: business.phoneHref.replace("tel:", ""),
      },
      serviceUrl: business.bookingUrl,
    },
  };
}

export function townServiceSchema(town: Town) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `Taxi service in ${town.name}`,
    description: town.summary,
    url: `${business.url}areas/${town.slug}`,
    serviceType: "Taxi service",
    provider: { "@id": ORG_ID },
    areaServed: {
      "@type": "City",
      name: town.name,
    },
    availableChannel: {
      "@type": "ServiceChannel",
      servicePhone: {
        "@type": "ContactPoint",
        telephone: business.phoneHref.replace("tel:", ""),
      },
      serviceUrl: business.bookingUrl,
    },
  };
}

export function breadcrumbSchema(trail: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: new URL(item.path, business.url).toString(),
    })),
  };
}

export function faqSchema(faqs: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: { "@type": "Answer", text: faq.a },
    })),
  };
}

export function townListSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `Areas served by ${business.name}`,
    itemListElement: towns.map((town, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: `Taxi in ${town.name}`,
      url: `${business.url}areas/${town.slug}`,
    })),
  };
}

export function townFaqs(town: Town) {
  return [
    {
      q: `Do you provide taxi journeys in ${town.name}?`,
      a: `Yes. ${business.name} provides local taxi journeys in ${town.name} and the surrounding local area. The service is available ${business.hours}. Call or text ${business.phone} to discuss a journey.`,
    },
    {
      q: `Can I book a taxi from ${town.name} to Gatwick Airport?`,
      a: `Yes. ${business.name} takes bookings for journeys from ${town.name} to Gatwick Airport. Book online, by phone or text at ${business.phone}, or through the app.`,
    },
    {
      q: `How can I book a taxi in ${town.name}?`,
      a: `Book online, call or text ${business.phone}, or use the app. WhatsApp is also available at ${business.whatsapp}.`,
    },
    {
      q: `What vehicles can I request in ${town.name}?`,
      a: `${business.name} offers saloon, estate and MPV vehicles, including 6-, 7- and 8-seat options. Contact us when booking to discuss which option suits your journey.`,
    },
  ];
}

export const homeFaqs = [
  {
    q: "Where does Western Cars Uckfield operate?",
    a: `Western Cars Uckfield provides taxi journeys in Uckfield and the surrounding local area, as well as transfers to Gatwick Airport. Contact us on ${business.phone} to check a pickup.`,
  },
  {
    q: "How can I book a taxi?",
    a: `Book online, call or text ${business.phone}, or use the app. You can also contact us on WhatsApp at ${business.whatsapp}.`,
  },
  {
    q: "Are taxis available overnight?",
    a: `Yes. Western Cars Uckfield operates ${business.hours}.`,
  },
  {
    q: "Can I book a taxi to Gatwick Airport?",
    a: `Yes. Western Cars Uckfield takes bookings for taxi journeys between Uckfield and Gatwick Airport. Book online, by phone or text, or through the app.`,
  },
  {
    q: "What vehicle types are available?",
    a: "Saloon, estate and MPV options are available, including 6-, 7- and 8-seat vehicles. Contact us when booking to discuss your journey and vehicle choice.",
  },
];
