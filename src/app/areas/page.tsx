import Link from "next/link";
import {
  CheckList,
  CtaGroup,
  Figure,
  PageHero,
  Section,
  SectionHead,
} from "@/components/ui";
import { airports, business, otherAreas, ports, towns } from "@/lib/business";
import type { PhotoKey } from "@/lib/photos";
import { breadcrumbSchema } from "@/lib/schema";

export const metadata = {
  title: "Uckfield Taxi Service Area",
  description: `${business.name} provides local taxi journeys in Uckfield and the surrounding local area, plus Gatwick Airport transfers. Call ${business.phone}.`,
  alternates: { canonical: "/areas" },
};

export default function AreasPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbSchema([
              { name: "Home", path: "/" },
              { name: "Areas we cover", path: "/areas" },
            ]),
          ),
        }}
      />

      <PageHero
        eyebrow="COVERAGE"
        photo="carEstate"
        title="Taxi service in Uckfield and the surrounding area"
        lede={`Book a local taxi journey in Uckfield or a transfer to Gatwick Airport. Call or text ${business.phone}, book online or use the app.`}
        trail={[
          { name: "Home", path: "/" },
          { name: "Areas we cover", path: "/areas" },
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
        <SectionHead
          eyebrow="LOCAL SERVICE"
          title="Taxi journeys in Uckfield"
          lede={`We serve Uckfield and the surrounding local area. Contact us to check whether a pickup is within our service area.`}
        />
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {towns.map((town) => (
            <Link
              key={town.slug}
              href={`/areas/${town.slug}`}
              className="group flex flex-col overflow-hidden rounded-lg border border-line bg-surface transition-[border-color,box-shadow] duration-150 ease-standard hover:border-primary hover:shadow-sm"
            >
              <Figure
                photo={town.photo as PhotoKey}
                ratio="card"
                rounded={false}
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              />
              <div className="flex flex-1 flex-col p-6">
                <h3 className="text-lg font-bold">
                  Taxis in {town.name}
                </h3>
                <p className="mt-3 flex-1 text-sm text-muted">{town.summary}</p>
                <span className="mt-6 text-sm font-semibold text-primary">
                  {town.name} details
                  <span
                    aria-hidden="true"
                    className="ml-2 inline-block transition-transform duration-150 ease-standard group-hover:translate-x-1"
                  >
                    &rarr;
                  </span>
                </span>
              </div>
            </Link>
          ))}
        </div>
      </Section>

      {otherAreas.length > 0 ? (
        <Section ground="mist">
          <SectionHead
            eyebrow="SURROUNDING AREA"
            title="Nearby places we cover"
            lede="Contact us to check a pickup location in the surrounding area."
          />
          <ul className="mt-8 flex flex-wrap gap-2">
            {otherAreas.map((a) => (
              <li
                key={a}
                className="rounded-lg border border-line bg-surface px-3 py-2 text-sm"
              >
                {a}
              </li>
            ))}
          </ul>
        </Section>
      ) : null}

      <Section>
        <div className="grid gap-9 lg:grid-cols-2 lg:items-start">
          <div>
            <SectionHead eyebrow="AIRPORTS" title="Airport transfers" />
            <ul className="mt-6 grid grid-cols-2 gap-3">
              {airports.map((a) => (
                <li
                  key={a}
                  className="rounded-lg border border-line bg-surface px-4 py-3 text-sm font-medium"
                >
                  {a}
                </li>
              ))}
            </ul>
          </div>
          {ports.length > 0 ? (
            <div>
              <SectionHead eyebrow="PORTS" title="Cruise and ferry ports" />
              <ul className="mt-6 grid gap-3">
                {ports.map((p) => (
                  <li
                    key={p}
                    className="rounded-lg border border-line bg-surface px-4 py-3 text-sm font-medium"
                  >
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>
      </Section>

      <Section ground="mist">
        <div className="grid gap-9 lg:grid-cols-2 lg:items-start">
          <SectionHead
            eyebrow="BOOKING"
            title="Ways to arrange a taxi"
            lede="Choose the booking method that suits you."
          />
          <CheckList
            className="sm:grid-cols-2"
            items={[
              "Book online",
              `Call ${business.phone}`,
              `Text ${business.phone}`,
              "Book through the app",
            ]}
          />
        </div>
      </Section>

      <Section>
        <div className="rounded-lg border border-line bg-surface p-6 shadow-sm md:p-10">
          <h2 className="text-2xl font-bold md:text-3xl">
            Need to check a pickup?
          </h2>
          <p className="mt-3 max-w-[620px] text-base text-muted">
            Contact Western Cars Uckfield if you need to check whether your
            pickup is within the Uckfield and surrounding local area.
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
