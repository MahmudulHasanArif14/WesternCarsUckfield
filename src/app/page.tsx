import Link from "next/link";
import { HomeHero } from "@/components/home-hero";
import {
  AppBadges,
  BookNowIcon,
  ButtonLink,
  CardLink,
  CarIcon,
  ClockIcon,
  FAQAccordion,
  FeatureRow,
  Figure,
  HeadingDivider,
  PhoneIcon,
  PlaneIcon,
  Section,
  SectionHead,
  ShieldIcon,
} from "@/components/ui";
import {
  airports,
  areas,
  business,
  featuredServices,
  services,
  towns,
} from "@/lib/business";
import { faqSchema, homeFaqs, townListSchema } from "@/lib/schema";

export const metadata = {
  title: `Uckfield Taxis & Gatwick Transfers`,
  description: `Book a local taxi in Uckfield or a transfer to Gatwick Airport with Western Cars Uckfield. Available 24 hours. Call or text ${business.phone}.`,
  alternates: { canonical: "/" },
};

const welcome = [
  {
    h: `Local taxis in ${business.base}`,
    p: `${business.name} provides local taxi journeys in Uckfield and the surrounding local area.`,
  },
  {
    h: "Gatwick Airport transfers",
    p: "We take bookings for taxi journeys between Uckfield and Gatwick Airport. Use the online booking service, call or text us, or book through the app.",
  },
  {
    h: "Vehicle options",
    p: "Choose from saloon, estate and MPV vehicles, including 6-, 7- and 8-seat options. Contact us when booking to discuss the right vehicle for your trip.",
  },
  {
    h: "Book at any time",
    p: `Our taxi service is available ${business.hours}. Book online, by phone, text or app.`,
  },
];

const whyUs = [
  {
    icon: <ShieldIcon />,
    title: "Uckfield local service",
    body: "Book local taxi journeys in Uckfield and the surrounding area.",
  },
  {
    icon: <ClockIcon />,
    title: "24/7 taxi service",
    body: `Western Cars Uckfield is available ${business.hours}.`,
  },
  {
    icon: <CarIcon />,
    title: "Vehicle choice",
    body: "Saloon, estate and MPV vehicles, including 6-, 7- and 8-seat options.",
  },
  {
    icon: <PlaneIcon />,
    title: "Gatwick transfers",
    body: "Arrange a taxi from Uckfield to Gatwick Airport using our online booking service, by phone, text or app.",
  },
];

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema(homeFaqs)),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(townListSchema()) }}
      />

      <HomeHero />

      {/* ───────── Welcome ───────── */}
      <Section>
        <SectionHead
          title={`Welcome to ${business.name}`}
          eyebrow={`Taxi and private hire for ${business.region}`}
        />
        <div className="mt-10 grid grid-cols-1 items-start gap-10 md:grid-cols-2">
          <div className="space-y-4 text-sm leading-relaxed">
            {welcome.map((w) => (
              <div key={w.h}>
                <h3 className="mb-1 text-sm font-bold">{w.h}</h3>
                <p>{w.p}</p>
              </div>
            ))}
            <div className="border-t border-line pt-4">
              <h3 className="mb-1 text-sm font-bold">
                Book your taxi in {business.base} now
              </h3>
              <p>
                Call{" "}
                <a
                  href={business.phoneHref}
                  className="rounded-sm font-bold text-primary hover:underline"
                >
                  {business.phone}
                </a>
                , book online through our booking service, or{" "}
                <Link
                  href="/book"
                  className="rounded-sm font-bold text-primary hover:underline"
                >
                  send an enquiry
                </Link>
                .
              </p>
            </div>
          </div>

          <div className="space-y-6">
            <Figure photo="carSaloon" ratio="card" />
            <div className="rounded-lg border border-line bg-mist/40 p-6">
              <h3 className="text-base font-bold">Key facts</h3>
              <dl className="mt-4 grid gap-x-6 gap-y-3 text-sm sm:grid-cols-2">
                {[
                  ["Who", business.name],
                  ["Where", `${business.base}, ${business.addressRegion}`],
                  ["Covering", business.region],
                  ["Hours", business.hours],
                  ["Phone", business.phone],
                  ["WhatsApp", business.whatsapp],
                  ["Vehicles", "Saloon, estate and MPV; 6-, 7- and 8-seat options"],
                  ["Booking", "Online, phone, text or app"],
                ].map(([k, v]) => (
                  <div key={k}>
                    <dt className="text-xs font-semibold tracking-wide text-muted uppercase">
                      {k}
                    </dt>
                    <dd className="mt-0.5 font-medium break-words">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </Section>

      {/* ───────── Services ───────── */}
      <Section ground="mist" id="our-services">
        <SectionHead
          title="Local taxis and Gatwick transfers"
          eyebrow="What we do"
          lede="Choose a local taxi journey in Uckfield or arrange a transfer to Gatwick Airport."
        />
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featuredServices.map((s) => (
            <CardLink
              key={s.slug}
              href={`/services/${s.slug}`}
              title={s.name}
              cta="See details"
            >
              {s.summary}
            </CardLink>
          ))}
        </div>
        <div className="mt-10 text-center">
          <ButtonLink href="/services" variant="outline">
            All {services.length} services
          </ButtonLink>
        </div>
      </Section>

      {/* ───────── App band ───────── */}
      <Section ground="navy">
        <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-[1.2fr_0.8fr]">
          <div>
            <h2 className="mb-4 text-2xl font-bold text-surface uppercase md:text-3xl">
              Book your taxi your way
            </h2>
            <HeadingDivider tone="light" align="left" />
            <p className="mt-5 mb-6 text-sm leading-relaxed text-surface/80">
              Book online, by phone, text or through the Western Cars app.
              Choose the option that works for your journey and contact us if
              you need help with a vehicle choice.
            </p>
            <AppBadges appUrl={business.appUrl} />
          </div>
          <div className="grid gap-4">
            {[
              ["Book online", "Through our booking service"],
              ["Call or text", business.phone],
              ["Use the app", "iPhone and Android"],
              ["Ask about a vehicle", "Saloon, estate or MPV"],
            ].map(([t, s]) => (
              <div
                key={t}
                className="flex items-baseline justify-between gap-4 rounded-lg border border-surface/15 bg-surface/5 px-4 py-3"
              >
                <span className="text-sm font-semibold text-surface">{t}</span>
                <span className="shrink-0 text-xs text-surface/70">{s}</span>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* ───────── Service areas band ───────── */}
      <Section ground="primary">
        <h2 className="text-2xl font-bold text-surface md:text-3xl">
        Our taxi service area
        </h2>
        <HeadingDivider tone="light" align="left" />
        <p className="mt-5 mb-5 text-sm text-surface/90">
          {business.name} provides taxi journeys in {business.region}.
        </p>
        <ul className="mb-6 grid grid-cols-2 gap-x-4 gap-y-1 text-sm sm:grid-cols-3 md:grid-cols-4">
          {areas.map((a) => (
            <li key={a} className="flex items-center gap-1 text-surface/90">
              <span aria-hidden="true" className="opacity-60">
                ·
              </span>
              {a}
            </li>
          ))}
        </ul>

        <h3 className="mt-8 mb-3 text-base font-bold text-surface">
          Local taxi service
        </h3>
        <ul className="mb-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {towns.map((t) => (
            <li key={t.slug}>
              <Link
                href={`/areas/${t.slug}`}
                className="block rounded-lg border border-surface/25 bg-surface/10 px-4 py-3 text-sm font-semibold text-surface transition-colors duration-150 ease-standard hover:bg-surface hover:text-primary"
              >
                Taxis in {t.name}
              </Link>
            </li>
          ))}
        </ul>

        <p className="mb-6 text-sm text-surface/90">
          If your pickup is outside the area listed, contact us to check
          availability —{" "}
          <Link
            href="/areas"
            className="rounded-sm underline hover:opacity-100"
          >
            see our full coverage
          </Link>{" "}
          or{" "}
          <Link
            href="/services"
            className="rounded-sm underline hover:opacity-100"
          >
            browse our taxi services
          </Link>
          .
        </p>
        <ButtonLink href={business.bookingUrl} variant="onBand">
          <BookNowIcon />
          Book Online
        </ButtonLink>
      </Section>

      {/* ───────── Why choose us ───────── */}
      <Section>
        <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-2">
          <div className="space-y-8">
            {whyUs.map((w) => (
              <FeatureRow key={w.title} icon={w.icon} title={w.title}>
                {w.body}
              </FeatureRow>
            ))}
          </div>
          <Figure photo="carMpvFront" ratio="card" />
        </div>
      </Section>

      {/* ───────── Airports ───────── */}
      <Section ground="mist">
        <SectionHead
          title="Taxi transfers to Gatwick Airport"
          eyebrow="Airport transfers"
          lede="Arrange a taxi journey from Uckfield to Gatwick Airport. Contact us or use the online booking service to plan your trip."
        />
        <ul className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {airports.map((a) => (
            <li
              key={a}
              className="rounded-lg border border-line bg-surface px-4 py-3 text-center text-sm font-semibold shadow-sm"
            >
              {a}
            </li>
          ))}
        </ul>
        <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
          <ButtonLink href="/services/airport-transfers">
            Airport transfer details
          </ButtonLink>
          <ButtonLink href={business.bookingUrl} variant="outline">
            <BookNowIcon />
            Book a transfer
          </ButtonLink>
        </div>
      </Section>

      {/* ───────── Reviews & location ───────── */}
      <Section>
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-stretch">
          <div className="rounded-lg border border-line bg-surface p-6 shadow-sm md:p-8">
            <h2 className="text-2xl font-bold md:text-3xl">
              Leave us a review
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted">
              Used Western Cars Uckfield recently? Share your experience on
              Google or Trustpilot. Customer feedback helps local passengers
              choose a taxi and helps us improve our service.
            </p>
            <div className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              <ButtonLink
                href={business.googleReviewUrl}
                variant="primary"
                size="lg"
              >
                Review on Google
              </ButtonLink>
              <ButtonLink
                href={business.trustpilotUrl}
                variant="outline"
                size="lg"
              >
                Review on Trustpilot
              </ButtonLink>
            </div>
            <p className="mt-5 text-xs text-muted">
              Google review opens in a new tab. Trustpilot opens in a new tab.
            </p>
          </div>

          <div className="overflow-hidden rounded-lg border border-line bg-mist shadow-sm">
            <iframe
              title={`Map showing ${business.name} in ${business.addressLocality}`}
              src={business.mapEmbedUrl}
              width="100%"
              height="420"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="block border-0"
            />
          </div>
        </div>
      </Section>

      {/* ───────── FAQ ───────── */}
      <Section>
        <SectionHead
          title="Before you book"
          eyebrow="Frequently asked questions"
          lede={`If your question is not here, call or text ${business.phone}.`}
        />
        <div className="mx-auto mt-10 max-w-3xl">
          <FAQAccordion items={homeFaqs} />
        </div>
      </Section>

      {/* ───────── Final CTA ───────── */}
      <section className="bg-primary py-14 text-surface">
        <div className="container-page text-center">
          <h2 className="text-2xl font-bold text-surface md:text-3xl">
            Need a car? Book it now.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-surface/90">
            Book online or call or text us on {business.phone}. You can also
            arrange a journey through the app.
          </p>
          <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <ButtonLink href={business.bookingUrl} variant="onBand" size="lg">
              <BookNowIcon />
              Book Online
            </ButtonLink>
            <ButtonLink
              href={business.phoneHref}
              size="lg"
              variant="onBand"
              className="border-surface bg-transparent text-surface hover:bg-surface hover:text-primary hover:opacity-100"
            >
              <PhoneIcon />
              {business.phone}
            </ButtonLink>
          </div>
          <p className="mt-5 text-sm text-surface/80">
            Or{" "}
            <Link href="/book" className="rounded-sm font-bold underline">
              send an enquiry
            </Link>
            .
          </p>
        </div>
      </section>
    </>
  );
}
