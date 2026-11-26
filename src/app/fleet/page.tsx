import {
  CheckList,
  CtaGroup,
  Figure,
  PageHero,
  Section,
  SectionHead,
} from "@/components/ui";
import { business } from "@/lib/business";
import type { PhotoKey } from "@/lib/photos";
import { breadcrumbSchema } from "@/lib/schema";

export const metadata = {
  title: "Taxi Vehicle Options in Uckfield",
  description: `${business.name} offers saloon, estate and MPV vehicles, including 6-, 7- and 8-seat options. Call ${business.phone} to discuss a journey.`,
  alternates: { canonical: "/fleet" },
};

const fleet = [
  {
    name: "Saloon",
    photo: "carSaloon",
    capacity: "Saloon vehicle",
    body: "A saloon option for local taxi journeys and Gatwick Airport transfers.",
    good: [
      "Local taxi journeys",
      "Uckfield to Gatwick transfers",
      "Ask about availability when booking",
    ],
  },
  {
    name: "Estate",
    photo: "carEstate",
    capacity: "Estate vehicle",
    body: "An estate option for passengers who prefer a vehicle with an estate body style.",
    good: [
      "Local taxi journeys",
      "Uckfield to Gatwick transfers",
      "Ask about availability when booking",
    ],
  },
  {
    name: "MPV / People Carrier",
    photo: "carMpvFront",
    capacity: "MPV vehicle",
    body: "MPV vehicles are available, including 6-, 7- and 8-seat options.",
    good: [
      "6-seat option",
      "7-seat option",
      "8-seat option",
      "Ask about availability when booking",
    ],
  },
];

export default function FleetPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbSchema([
              { name: "Home", path: "/" },
              { name: "Fleet", path: "/fleet" },
            ]),
          ),
        }}
      />

      <PageHero
        eyebrow="OUR FLEET"
        photo="carMpvFront"
        title="Vehicle options for Uckfield taxi journeys"
        lede="Choose from saloon, estate and MPV vehicles, including 6-, 7- and 8-seat options."
        trail={[
          { name: "Home", path: "/" },
          { name: "Fleet", path: "/fleet" },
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
        <div className="grid gap-6 lg:grid-cols-2">
          {fleet.map((v) => (
            <article
              key={v.name}
              className="overflow-hidden rounded-lg border border-line bg-surface transition-[border-color,box-shadow] duration-150 ease-standard hover:border-primary hover:shadow-sm"
            >
              <Figure
                photo={v.photo as PhotoKey}
                ratio="wide"
                rounded={false}
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="p-6">
              <h2 className="text-lg font-bold">{v.name}</h2>
              <p className="mt-1 text-xs font-semibold text-primary">
                {v.capacity}
              </p>
              <p className="mt-4 text-sm text-muted">{v.body}</p>
              <p className="mt-6 text-xs font-semibold tracking-[0.08em] text-muted">
                GOOD FOR
              </p>
              <CheckList items={v.good} className="mt-3 text-sm" />
              </div>
            </article>
          ))}
        </div>
      </Section>

      <Section ground="mist">
        <SectionHead
          eyebrow="VEHICLE OPTIONS"
          title="Choosing a vehicle for your trip"
        />
        <CheckList
          className="mt-8 sm:grid-cols-2 lg:grid-cols-3"
          items={[
            "Saloon, estate and MPV options",
            "6-, 7- and 8-seat options",
            "Local Uckfield taxi journeys",
            "Gatwick Airport transfers",
          ]}
        />
      </Section>

      <Section>
        <div className="rounded-lg border border-line bg-surface p-6 shadow-sm md:p-10">
          <h2 className="text-2xl font-bold md:text-3xl">
            Not sure which you need?
          </h2>
          <p className="mt-3 max-w-[620px] text-base text-muted">
            Call or text us on {business.phone} to discuss the vehicle options
            for your journey.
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
