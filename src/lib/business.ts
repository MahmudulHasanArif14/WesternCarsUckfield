/**
 * Canonical business data. Keep contact details and confirmed service facts
 * here so customer-facing copy and structured data stay consistent.
 */

export const business = {
  name: "Western Cars Uckfield",
  tagline: "Taxi & Private Hire",
  url: "https://westerncarsuckfield.co.uk/",
  phone: "01825 705700",
  phoneHref: "tel:+441825705700",
  smsHref: "sms:+441825705700",
  whatsapp: "+44 7722 489859",
  whatsappHref: "https://wa.me/447722489859",
  bookingUrl: "https://westerncars.webbooker.icabbi.com/",
  appUrl: "https://icab.bi/Western",
  googleReviewUrl: "https://share.google/puRXtOYtvg7DrtqFZ",
  googleProfileUrl: "https://share.google/puRXtOYtvg7DrtqFZ",
  facebookUrl: "https://www.facebook.com/westerncarsuckfield",
  trustpilotUrl: "https://uk.trustpilot.com/review/westerncars.co.uk",
  mapUrl: "https://share.google/puRXtOYtvg7DrtqFZ",
  mapEmbedUrl:
    "https://www.google.com/maps?q=Uckfield%2C+East+Sussex&output=embed",
  region: "Uckfield and the surrounding local area",
  regionLong: "Uckfield and the surrounding local area, East Sussex",
  area: "Uckfield, East Sussex",
  base: "Uckfield",
  addressLocality: "Uckfield",
  addressRegion: "East Sussex",
  hours: "24 hours a day, 7 days a week",
} as const;

export const airports = ["Gatwick"] as const;
export const ports: readonly string[] = [];

export type Town = {
  slug: string;
  name: string;
  summary: string;
  body: readonly string[];
  nearby: readonly string[];
  photo: string;
};

export const towns = [
  {
    slug: "uckfield",
    name: "Uckfield",
    photo: "carSaloon",
    summary:
      "Local taxi journeys in Uckfield and the surrounding area, plus taxi transfers to Gatwick Airport.",
    body: [
      "Western Cars Uckfield provides local taxi journeys in Uckfield and the surrounding local area.",
      "Taxi journeys from Uckfield to Gatwick Airport can be arranged through the online booking service, by phone or text, or through the app.",
      `The service is available ${business.hours}. Call or text ${business.phone} to discuss a journey.`,
    ],
    nearby: [],
  },
] as const satisfies readonly Town[];

export const otherAreas: readonly string[] = [];
export const areas = ["Uckfield"] as const;

export function getTown(slug: string): Town | undefined {
  return towns.find((town) => town.slug === slug);
}

export type Service = {
  slug: string;
  name: string;
  short: string;
  summary: string;
  body: readonly string[];
  includes: readonly string[];
  group: "Travel";
  featured?: boolean;
  alsoKnownAs?: readonly string[];
  photo?: string;
};

export const services: readonly Service[] = [
  {
    slug: "local-taxi-service",
    photo: "carSaloon",
    name: "Local Taxi Service",
    short: "Local taxis",
    group: "Travel",
    featured: true,
    alsoKnownAs: ["Uckfield taxi"],
    summary:
      "Local taxi journeys in Uckfield and the surrounding area, available 24 hours a day.",
    body: [
      "Western Cars Uckfield provides local taxi journeys in Uckfield and the surrounding local area.",
      `Book online, by phone or text at ${business.phone}, or through the app. The service is available ${business.hours}.`,
    ],
    includes: [
      "Local taxi journeys in Uckfield and the surrounding area",
      "Booking online, by phone, text or app",
      "24-hour availability",
    ],
  },
  {
    slug: "airport-transfers",
    photo: "carEstate",
    name: "Gatwick Airport Transfers",
    short: "Gatwick transfers",
    group: "Travel",
    featured: true,
    alsoKnownAs: ["Uckfield to Gatwick taxi", "Gatwick taxi from Uckfield"],
    summary:
      "Taxi transfers from Uckfield to Gatwick Airport, available 24 hours a day.",
    body: [
      "Western Cars Uckfield takes bookings for taxi journeys between Uckfield and Gatwick Airport.",
      `Arrange a journey online, by phone or text at ${business.phone}, or through the app. Call us if you need help choosing a vehicle.`,
    ],
    includes: [
      "Taxi journeys between Uckfield and Gatwick Airport",
      "Booking online, by phone, text or app",
      "24-hour availability",
    ],
  },
];

export const serviceGroups = ["Travel"] as const;

export function getService(slug: string): Service | undefined {
  return services.find((service) => service.slug === slug);
}

export const featuredServices = services.filter((service) => service.featured);

export const allCategories = [
  "Taxi service",
  ...services.flatMap((service) => [
    service.name,
    ...(service.alsoKnownAs ?? []),
  ]),
];

export const copyrightYear = 2026;
export const contentUpdated = "2026-11-26";
