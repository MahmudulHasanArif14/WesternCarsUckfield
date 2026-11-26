import {
  CheckList,
  CtaGroup,
  PageHero,
  Section,
  SectionHead,
} from "@/components/ui";
import { business } from "@/lib/business";
import { photoCredits } from "@/lib/photos";
import { breadcrumbSchema } from "@/lib/schema";

export const metadata = {
  title: "About Western Cars Uckfield",
  description: `${business.name} provides local taxi journeys in Uckfield and Gatwick Airport transfers. Available ${business.hours}.`,
  alternates: { canonical: "/about" },
};

const values = [
  {
    title: "Local Uckfield journeys",
    body: "Arrange a taxi journey in Uckfield and the surrounding local area.",
  },
  {
    title: "Gatwick Airport transfers",
    body: "Book a taxi transfer between Uckfield and Gatwick Airport.",
  },
  {
    title: "Vehicle options",
    body: "Choose from saloon, estate and MPV vehicles, including 6-, 7- and 8-seat options.",
  },
  {
    title: "Available around the clock",
    body: `Our taxi service is available ${business.hours}.`,
  },
];

export default function AboutPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbSchema([
              { name: "Home", path: "/" },
              { name: "About", path: "/about" },
            ]),
          ),
        }}
      />

      <PageHero
        eyebrow="ABOUT US"
        photo="carMpvFront"
        title={`${business.name} — local taxis and Gatwick transfers`}
        lede={`We provide local taxi journeys in ${business.base} and the surrounding area, as well as transfers to Gatwick Airport. Book online, by phone, text or app. Our service is available ${business.hours}.`}
        trail={[
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ]}
      >
        <CtaGroup
          bookingUrl={business.bookingUrl}
          phone={business.phone}
          phoneHref={business.phoneHref}
          tone="onDark"
        />
      </PageHero>

      <Section>
        <div className="grid gap-9 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
          <div className="grid gap-6">
            <p className="text-base">
              Western Cars Uckfield provides taxi journeys for passengers in
              Uckfield and the surrounding local area. Gatwick Airport
              transfers can also be arranged.
            </p>
            <p className="text-base">
              Vehicle options include saloon, estate and MPV cars, including
              6-, 7- and 8-seat choices. Contact us when booking to discuss
              which vehicle best suits your journey.
            </p>
            <p className="text-base">
              You can book online, by phone, text or app. The service is
              available 24 hours a day, seven days a week.
            </p>
          </div>

          <div className="rounded-lg border border-line bg-surface p-6 shadow-sm">
            <h2 className="text-lg font-bold">The essentials</h2>
            <dl className="mt-4 grid gap-4">
              {[
                ["Service area", business.region],
                ["Available", business.hours],
                ["Phone", business.phone],
                ["WhatsApp", business.whatsapp],
                ["Vehicles", "Saloon, estate and MPV; 6-, 7- and 8-seat options"],
                ["Booking", "Online, phone, text or app"],
              ].map(([k, v]) => (
                <div
                  key={k}
                  className="grid gap-1 border-b border-line pb-4 last:border-0 last:pb-0"
                >
                  <dt className="text-xs font-semibold tracking-[0.08em] text-muted">
                    {k.toUpperCase()}
                  </dt>
                  <dd className="text-sm font-medium break-words">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </Section>

      <Section ground="mist">
        <SectionHead
          eyebrow="WHAT YOU CAN BOOK"
          title="Local journeys, Gatwick transfers and vehicle options"
        />
        <div className="mt-8 grid gap-6 sm:grid-cols-2">
          {values.map((v) => (
            <div
              key={v.title}
              className="rounded-lg border border-line bg-surface p-6"
            >
              <h3 className="text-base font-bold">{v.title}</h3>
              <p className="mt-2 text-sm text-muted">{v.body}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <div className="grid gap-9 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <SectionHead
            eyebrow="BOOKING"
            title="Ways to arrange your journey"
            lede="Choose the booking method that suits you."
          />
            <CheckList
              items={[
                "Book online",
                `Call ${business.phone}`,
                `Text ${business.phone}`,
                "Book through the app",
              ]}
            />
        </div>
      </Section>

      {/* Attribution required by the CC licences on the site photography.
          Delete this whole section once the company's own photos replace them
          and every `credit` in lib/photos.ts is null. */}
      {photoCredits.length > 0 ? (
        <Section ground="mist">
          <SectionHead
            eyebrow="PHOTOGRAPHY CREDITS"
            title="Image attribution"
            lede="The following externally credited images are used under their listed licences."
          />
          <ul className="mt-8 grid gap-2 text-xs text-muted sm:grid-cols-2 lg:grid-cols-3">
            {photoCredits.map((c) => (
              <li
                key={c.src}
                className="rounded-lg border border-line bg-surface px-4 py-3"
              >
                {c.author} —{" "}
                <a
                  href={c.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline transition-colors duration-150 ease-standard hover:text-primary"
                >
                  source
                </a>
                ,{" "}
                <a
                  href={c.licenseUrl}
                  target="_blank"
                  rel="noopener noreferrer license"
                  className="underline transition-colors duration-150 ease-standard hover:text-primary"
                >
                  {c.license}
                </a>
              </li>
            ))}
          </ul>
        </Section>
      ) : null}

      <Section>
        <div className="rounded-lg border border-line bg-surface p-6 shadow-sm md:p-10">
          <h2 className="text-2xl font-bold md:text-3xl">
            Try us on your next journey
          </h2>
          <p className="mt-3 max-w-[620px] text-base text-muted">
            Book online, or call or text {business.phone} to discuss a local
            journey or Gatwick transfer.
          </p>
          <CtaGroup
            className="mt-7"
            size="lg"
            bookingUrl={business.bookingUrl}
            phone={business.phone}
            phoneHref={business.phoneHref}
          />
        </div>
      </Section>
    </>
  );
}
