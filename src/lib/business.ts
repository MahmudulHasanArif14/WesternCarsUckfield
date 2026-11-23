/**
 * Canonical business data. Every phone number, email and address on the site
 * reads from here — never hardcode contact details in a component.
 */

export const business = {
  name: "Western Cars Portsmouth",
  legalName: "Western Cars Portsmouth",
  tagline: "Taxi & Private Hire",
  url: "https://westerncarsportsmouth.co.uk/",
  phone: "023 9326 7000",
  phoneHref: "tel:+442393267000",
  whatsapp: "+44 7722 489859",
  whatsappHref: "https://wa.me/447722489859",
  /** Live online booking system (iCabbi web booker). */
  bookingUrl: "https://westerncars.webbooker.icabbi.com/",
  /** iCabbi app listing — one link that resolves to Play Store or App Store. */
  appUrl: "https://icab.bi/Western",
  googleReviewUrl: "https://g.page/r/CXS3Qdpj1kIsEBM/review",
  googleProfileUrl: "https://share.google/pyF9G4lQgoN33SS9e",
  trustpilotUrl: "https://uk.trustpilot.com/review/westerncars.co.uk",
  mapUrl:
    "https://www.google.com/maps/search/?api=1&query=1000%20Lakeside%20North%20Harbour%2C%20Western%20Rd%2C%20Portsmouth%20PO6%203EZ",
  mapEmbedUrl:
    "https://www.google.com/maps?q=1000%20Lakeside%20North%20Harbour%2C%20Western%20Rd%2C%20Portsmouth%20PO6%203EZ&output=embed",

  /**
   * Positioning: the firm serves Portsmouth and the surrounding areas. Use
   * `region` in customer-facing copy and `base` for the office location.
   */
  region: "Portsmouth and surrounding areas",
  regionLong: "Portsmouth, Hampshire and surrounding areas",
  /** The area served, for copy like "licensed across {area}". */
  area: "Portsmouth and Hampshire",
  base: "Portsmouth",
  /** Kept for schema.org PostalAddress, which needs a real locality. */
  addressStreet: "1000 Lakeside North Harbour, Regus, Western Rd",
  addressLocality: "Portsmouth",
  addressRegion: "Hampshire",
  postalCode: "PO6 3EZ",

  hours: "24 hours a day, 7 days a week",
  /** Approximate centroid of the coverage area, for LocalBusiness geo. */
  geo: { lat: 50.8467, lng: -1.0873, radiusKm: 35 },
} as const;

export const airports = [
  "Gatwick",
  "Heathrow",
  "Stansted",
  "Luton",
  "London City",
  "Southampton",
  "Bristol",
  "Birmingham",
] as const;

export const ports = ["Southampton", "Portsmouth", "Dover"] as const;

/**
 * Towns with their own landing page at /areas/[slug]. These are the places
 * worth ranking for individually. Everywhere else we cover is listed in
 * `otherAreas` below and on /areas-we-cover.
 */
export type Town = {
  slug: string;
  name: string;
  /** Appears in the page title and H1. */
  summary: string;
  /** Two or three paragraphs of genuinely local copy. */
  body: string[];
  /** Nearby places this page also answers for. */
  nearby: string[];
  /** Typical journeys from this town, with honest rough times. */
  journeys: { to: string; time: string }[];
  /** Key into the photo registry. */
  photo: string;
};

export const towns = [
  {
    slug: "pulborough",
    name: "Pulborough",
    photo: "carMpvFront",
    summary:
      "Pulborough taxis for local journeys, station transfers, appointments and airport transfers — pre-booked or on demand.",
    body: [
      "Western Cars Portsmouth provides pre-booked and local taxi journeys from Pulborough and the surrounding area.",
      "We regularly take passengers to Pulborough railway station, local appointments, hotels, airports and destinations across the UK mainland.",
      "For anything time-critical, book in advance and we will confirm the vehicle, pickup details and fixed price before you travel.",
    ],
    nearby: ["West Chiltington", "Storrington", "Billingshurst", "Southwater"],
    journeys: [
      { to: "Southampton Airport", time: "approx. 30 minutes" },
      { to: "Gatwick Airport", time: "approx. 1h 15m" },
      { to: "Pulborough Station", time: "approx. 10 minutes" },
      { to: "Southampton Cruise Terminal", time: "approx. 35 minutes" },
    ],
  },
  {
    slug: "fareham",
    name: "Fareham",
    photo: "carSaloon",
    summary:
      "Taxi and private hire journeys in Fareham, including local pickups and airport transfers.",
    body: [
      "We provide pre-booked taxi journeys between Fareham, Portsmouth and destinations across Hampshire.",
      "Airport, cruise port and railway station transfers can be arranged as fixed-price journeys before travel.",
      "Local, group and accessible vehicles can be matched to the passenger and luggage requirements.",
    ],
    nearby: ["Portchester", "Stubbington", "Swanwick", "Titchfield"],
    journeys: [
      { to: "Portsmouth", time: "approx. 20 minutes" },
      { to: "Southampton Airport", time: "approx. 25 minutes" },
      { to: "Southampton Cruise Terminal", time: "approx. 25 minutes" },
      { to: "Gatwick Airport", time: "approx. 1h 30m" },
    ],
  },
  {
    slug: "havant",
    name: "Havant",
    photo: "carEstate",
    summary:
      "Havant taxis for local journeys, railway transfers and fixed-price airport or port travel.",
    body: [
      "We cover Havant and nearby Hampshire areas for pre-booked local and longer-distance journeys.",
      "Airport, ferry port and railway station transfers can be arranged with a confirmed vehicle and fixed price.",
      "Tell us the pickup, destination, passengers and luggage so we can match the right vehicle.",
    ],
    nearby: ["Bedhampton", "Emsworth", "Waterlooville", "Hayling Island"],
    journeys: [
      { to: "Portsmouth", time: "approx. 25 minutes" },
      { to: "Southampton Airport", time: "approx. 45 minutes" },
      { to: "Gatwick Airport", time: "approx. 1h 20m" },
      {
        to: "Portsmouth International Ferry Terminal",
        time: "approx. 25 minutes",
      },
    ],
  },
  {
    slug: "gosport",
    name: "Gosport",
    photo: "carMpvSide",
    summary:
      "Gosport taxis for local journeys, Portsmouth crossings and fixed-price airport transfers.",
    body: [
      "We provide pre-booked taxi journeys across Gosport and the surrounding peninsula.",
      "We can arrange local trips, cruise port travel and airport transfers with passengers and luggage confirmed before departure.",
      "Accessible and group vehicles are available when requested and confirmed at booking.",
    ],
    nearby: ["Lee-on-the-Solent", "Alverstoke", "Stokes Bay", "Elson"],
    journeys: [
      { to: "Portsmouth", time: "approx. 15 minutes" },
      { to: "Southampton Cruise Terminal", time: "approx. 45 minutes" },
      { to: "Southampton Airport", time: "approx. 40 minutes" },
      { to: "Gatwick Airport", time: "approx. 1h 30m" },
    ],
  },
  {
    slug: "southampton",
    name: "Southampton",
    photo: "carExecutive",
    summary:
      "Southampton taxis for cruise port transfers, airport journeys and private hire travel.",
    body: [
      "We run pre-booked journeys from Portsmouth and Hampshire to Southampton and Southampton cruise terminals.",
      "Airport and port transfers can include confirmed pickup details, fixed pricing and luggage capacity.",
      "Executive, group and accessible vehicles can be arranged when requested.",
    ],
    nearby: ["Eastleigh", "Totton", "Ocean Village", "Hythe"],
    journeys: [
      { to: "Southampton Cruise Terminal", time: "approx. 35 minutes" },
      { to: "Southampton Airport", time: "approx. 30 minutes" },
      { to: "Portsmouth", time: "approx. 35 minutes" },
      { to: "Gatwick Airport", time: "approx. 1h 30m" },
    ],
  },
] as const satisfies readonly Town[];

/** Covered, but without a page of their own. */
export const otherAreas = [
  "Southsea",
  "Port Solent",
  "Cosham",
  "Waterlooville",
  "Gosport",
  "Portchester",
  "Titchfield",
  "Stubbington",
  "Emsworth",
  "Hayling Island",
  "Lee-on-the-Solent",
  "Alverstoke",
  "Petersfield",
  "Bognor Regis",
  "Chichester",
  "Southampton",
] as const;

/** Flat list of every named place, for schema areaServed and the footer. */
export const areas = [...towns.map((t) => t.name), ...otherAreas] as const;

export function getTown(slug: string): Town | undefined {
  return towns.find((t) => t.slug === slug);
}

export type Service = {
  slug: string;
  name: string;
  /** Shown in nav and cards. */
  short: string;
  /** Meta description and hero subhead. */
  summary: string;
  /** Longer body copy, one paragraph per entry. */
  body: string[];
  /** Concrete, checkable inclusions. */
  includes: string[];
  /** Grouped in the services index. */
  group: "Travel" | "Business" | "Occasions" | "Specialist";
  /** Surfaced in the primary navigation menu. */
  featured?: boolean;
  /** Additional service categories this page answers for. */
  alsoKnownAs?: string[];
  /** Key into the photo registry in lib/photos.ts. */
  photo?: string;
};

export const services: Service[] = [
  {
    slug: "airport-transfers",
    photo: "carEstate",
    name: "Airport Transfers",
    short: "Airport transfers",
    group: "Travel",
    featured: true,
    alsoKnownAs: ["Airport shuttle service", "Meet and greet service"],
    summary:
      "Fixed-price airport transfers from Portsmouth to Gatwick, Heathrow and every major UK airport, with flight tracking and meet and greet.",
    body: [
      "We run airport transfers from Portsmouth and the surrounding Hampshire area every day of the year, at any hour. Gatwick and Heathrow journeys are quoted for the whole transfer before you travel.",
      "Your driver tracks your inbound flight. If you land early we are already there; if you are delayed, your pickup moves with the flight at no extra charge. For arrivals we offer meet and greet in the terminal with a name board, or a kerbside pickup if you would rather go straight to the car.",
      "Prices are quoted and fixed before you travel — no meter, no surcharge for a late landing, and no parking charges added afterwards.",
    ],
    includes: [
      "Fixed price confirmed in writing before you travel",
      "Live flight tracking on every arrival",
      "Free waiting time after landing",
      "Meet and greet in arrivals, or kerbside pickup",
      "All parking and drop-off charges included",
      "Help with luggage, and child seats on request",
    ],
  },
  {
    slug: "corporate-travel",
    photo: "carExecutive",
    name: "Corporate Travel",
    short: "Corporate travel",
    group: "Business",
    featured: true,
    alsoKnownAs: ["Corporate account service", "Executive service"],
    summary:
      "Account-based corporate travel and executive cars for businesses across Portsmouth and Hampshire, with monthly invoicing and named drivers.",
    body: [
      "We hold corporate accounts for employers across Portsmouth and Hampshire, from single-site offices to companies moving visiting clients between London and the South Coast. Bookings are placed by phone, email or WhatsApp and confirmed back to whoever needs the confirmation.",
      "Accounts are invoiced monthly with a cost centre or reference against each journey, so travel can be reconciled without chasing receipts. Regular runs — the same station pickup each Monday, the same airport trip each quarter — can be set as a standing booking.",
      "For client-facing journeys we assign an executive saloon and a driver who knows the route, suited and briefed on where to wait.",
    ],
    includes: [
      "Monthly invoicing with per-journey references",
      "Named, vetted drivers for regular runs",
      "Executive saloons for client-facing travel",
      "Standing bookings for recurring journeys",
      "Priority dispatch for account holders",
      "A single point of contact for your bookings",
    ],
  },
  {
    slug: "wheelchair-accessible-taxis",
    photo: "carAccessible",
    name: "Wheelchair Accessible Taxis",
    short: "Wheelchair accessible",
    group: "Specialist",
    featured: true,
    summary:
      "Wheelchair accessible taxis in Portsmouth with ramp access, four-point restraints and drivers trained in safe loading.",
    body: [
      "Our wheelchair accessible vehicles take most manual and powered chairs without the passenger needing to transfer. Access is by a non-slip ramp at the rear, and the chair is secured with a four-point restraint system plus a separate occupant belt.",
      "Drivers are trained in safe loading and will take the time it needs — there is no rush and no charge for the extra minutes. A companion or carer travels in the same vehicle at no additional cost.",
      "When you book, tell us the make of chair or its approximate width and whether it is manual or powered, and we will confirm the right vehicle for the journey.",
    ],
    includes: [
      "Rear ramp access — no transfer needed",
      "Four-point chair restraints and occupant belt",
      "Drivers trained in safe loading and securing",
      "A carer or companion travels free",
      "No charge for extra loading time",
      "Hospital, clinic and day-centre runs welcome",
    ],
  },
  {
    slug: "wedding-cars",
    photo: "carExecutive",
    name: "Wedding Cars",
    short: "Wedding cars",
    group: "Occasions",
    featured: true,
    alsoKnownAs: ["Wedding taxi transport"],
    summary:
      "Wedding car hire and guest transport across Portsmouth and Hampshire — a smart car for the couple and minibuses to move everyone else.",
    body: [
      "Wedding work is two jobs: getting the couple there calmly and on time, and moving everyone else without anybody being left on a verge. We quote for both together.",
      "For the couple we provide a valeted car with a suited driver who has driven the route beforehand and knows where to stop for photographs. For guests we run shuttles between hotel, ceremony and reception, as many loops as needed, and we take the last guests home at the end of the night.",
      "We confirm timings with you a week before, and again the day before. On the day your driver arrives early as standard.",
    ],
    includes: [
      "Route driven and timed in advance",
      "Valeted vehicle and suited driver",
      "Guest shuttles between venues, multiple loops",
      "Late-night returns after the reception",
      "Timings confirmed a week and a day before",
      "One quote covering couple and guests",
    ],
  },
  {
    slug: "executive-and-vip-travel",
    photo: "carExecutive",
    name: "Executive & VIP Travel",
    short: "Executive & VIP",
    group: "Business",
    featured: true,
    alsoKnownAs: [
      "Chauffeur service",
      "Chauffeur escort service",
      "VIP transport escort",
      "Security escort transport",
    ],
    summary:
      "Chauffeur-driven executive cars, VIP transport and discreet escort travel with vetted drivers and confirmed itineraries.",
    body: [
      "Executive travel is chauffeur work rather than taxi work: one driver assigned for the day or the itinerary, a car kept to showroom standard, and no conversation unless you start it.",
      "For VIP and escort travel we plan the route and the arrival point in advance, hold the vehicle where it needs to be rather than circling, and coordinate with venue or event security where there is any. Drivers on this work are vetted and experienced, and treat every detail of the booking as confidential.",
      "Half-day, full-day and multi-day bookings are available, including waiting time between appointments.",
    ],
    includes: [
      "One assigned driver for the full itinerary",
      "Executive saloon kept to showroom standard",
      "Routes and arrival points planned in advance",
      "Coordination with venue or event security",
      "Vetted drivers, complete discretion",
      "Half-day, full-day and multi-day hire",
    ],
  },
  {
    slug: "minibus-and-group-travel",
    photo: "carMpvSide",
    name: "Minibus & Group Travel",
    short: "Minibus & groups",
    group: "Travel",
    featured: true,
    alsoKnownAs: ["6-8 seater minibus taxi", "Large capacity taxi", "MVP hire"],
    summary:
      "6 to 8 seater minibus taxis for groups, with proper luggage space for airport runs and nights out.",
    body: [
      "Our 6 to 8 seater minibuses keep a group together in one vehicle instead of splitting across two cars at two fares. Every seat has a three-point belt.",
      "For airport work the key question is luggage, not seats: eight passengers with eight large cases will not fit one vehicle whatever the seat count. Tell us the number of large cases when you book and we will confirm whether one minibus is enough or a second vehicle is needed.",
      "Popular for golf trips, race days, hen and stag travel, sports teams and family holidays.",
    ],
    includes: [
      "6, 7 and 8 seat vehicles, all with three-point belts",
      "Luggage capacity confirmed before booking",
      "One fare for the group, not one per car",
      "Airport, port and event runs",
      "Late-night and early-morning availability",
      "Child seats and boosters on request",
    ],
  },
  {
    slug: "long-distance-taxi",
    photo: "carEstate",
    name: "Long Distance Taxi",
    short: "Long distance",
    group: "Travel",
    alsoKnownAs: ["Transportation service"],
    summary:
      "Fixed-price long-distance taxi journeys from Portsmouth to anywhere in the UK, including cruise ports and university runs.",
    body: [
      "We take long-distance bookings anywhere on the UK mainland — London and the South Coast most often, but regularly the Midlands, the West Country, Wales and the North.",
      "Long journeys are quoted as a fixed total rather than left on a meter, so the price does not move with traffic. On runs beyond about three hours we build in a comfort stop and, where the distance warrants it, a second driver.",
      "Cruise ports at Southampton, Portsmouth and Dover are a regular run, as are start-of-term and end-of-term university trips with a car loaded full.",
    ],
    includes: [
      "Fixed total quoted up front, traffic included",
      "Comfort stops planned on longer runs",
      "Cruise port transfers — Southampton, Portsmouth, Dover",
      "University term-start and term-end runs",
      "Return legs booked at the same time",
      "Large-luggage vehicles available",
    ],
  },
  {
    slug: "local-taxi-service",
    photo: "carSaloon",
    name: "Local Taxi Service",
    short: "Local taxis",
    group: "Travel",
    summary:
      "Local taxis in Portsmouth and the surrounding Hampshire area — station runs, shopping trips, appointments and school journeys.",
    body: [
      "The everyday work: Portsmouth stations, shops, appointments, the schools and home again. Short local journeys matter as much to us as the long airport runs.",
      "Pre-book for anything time-critical — a train to catch, a hospital appointment — and we will be outside before you need to leave. For regular journeys such as a weekly appointment we can set a standing booking so you do not have to ring each time.",
      "We cover Portsmouth, Southsea, Port Solent, Fareham, Havant, Gosport and the surrounding Hampshire area.",
    ],
    includes: [
      "Portsmouth station pickups and drop-offs",
      "Appointments, surgeries and hospital runs",
      "Standing bookings for regular journeys",
      "School and college journeys",
      "Card payment in every vehicle",
      "Pre-booked, or as soon as we can get to you",
    ],
  },
  {
    slug: "courier-service",
    photo: "carSaloon",
    name: "Courier Service",
    short: "Courier & parcels",
    group: "Business",
    summary:
      "Same-day courier service from Portsmouth — documents, parcels and urgent items delivered direct with no depot and no sorting.",
    body: [
      "A same-day courier run is a taxi journey without a passenger: your item is collected, driven straight to the address, and handed over. It never enters a depot, is never sorted, and is never left with a neighbour.",
      "We carry legal documents, signed contracts, keys, samples, spare parts, prescriptions and anything else that has to be somewhere today. The driver stays with the item for the whole journey.",
      "You get the driver's departure time and a confirmation on delivery, including the name of whoever signed for it.",
    ],
    includes: [
      "Direct collection to delivery, no depot",
      "Item stays with one driver throughout",
      "Confirmation on delivery, with signatory name",
      "Legal documents, keys, samples, spare parts",
      "Local, London and UK-wide runs",
      "Account billing for regular senders",
    ],
  },
  {
    slug: "event-and-hire-car-service",
    photo: "carMpvFront",
    name: "Event & Hire Car Service",
    short: "Events",
    group: "Occasions",
    alsoKnownAs: ["Event hire taxi transport", "Event hire car service"],
    summary:
      "Event transport and car hire with driver for race days, concerts, corporate days out and parties across Portsmouth and beyond.",
    body: [
      "Event travel is usually about the journey home, not the journey out. We hold vehicles for your end time so a group of twenty is not competing with everyone else for the same two taxis at eleven o'clock.",
      "Goodwood, Fontwell, Glyndebourne, Brighton and the London arenas are regular destinations. For larger groups we run several vehicles on a staggered schedule and keep one back for anyone who leaves late.",
      "Hire by the hour, the evening or the day, with the driver waiting between legs so you are not re-booking on the night.",
    ],
    includes: [
      "Vehicles held for your end time",
      "Several vehicles coordinated for larger groups",
      "Driver waits between legs — no re-booking",
      "Goodwood, Fontwell, Glyndebourne, Brighton, London",
      "Hourly, evening and full-day hire",
      "One invoice for the whole group",
    ],
  },
  {
    slug: "pet-friendly-taxi",
    photo: "carEstate",
    name: "Pet Friendly Taxi",
    short: "Pet friendly",
    group: "Specialist",
    summary:
      "Pet friendly taxis in Portsmouth — dogs and other animals welcome, with vet trips and airport runs taken as standard.",
    body: [
      "Not every taxi will take a dog. Ours will, as long as you tell us when you book so we send a suitable vehicle and allow for the space.",
      "Dogs travel in the boot area or footwell depending on size; bring a crate or a harness if your animal has one. Vet and emergency vet trips are a regular run for us, including out of hours.",
      "We also handle airport runs for owners travelling with a pet, and relocations where the animal and the luggage travel together.",
    ],
    includes: [
      "Dogs and small animals welcome, any size",
      "Crates and harnesses accommodated",
      "Vet and out-of-hours emergency vet runs",
      "Airport journeys with pets",
      "Protective covers used as standard",
      "No surcharge for assistance dogs",
    ],
  },
];

export const serviceGroups = [
  "Travel",
  "Business",
  "Occasions",
  "Specialist",
] as const;

export function getService(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}

export const featuredServices = services.filter((s) => s.featured);

/** Every service category this site answers for. */
export const allCategories: string[] = [
  "Taxi service",
  ...services.flatMap((s) => [s.name, ...(s.alsoKnownAs ?? [])]),
];

/**
 * Static build-time date values. `Cache Components` rejects `new Date()` during
 * prerender, and a copyright year does not need to be dynamic — bump it when
 * you next deploy in a new year.
 */
export const copyrightYear = 2026;
export const contentUpdated = "2026-10-29";
