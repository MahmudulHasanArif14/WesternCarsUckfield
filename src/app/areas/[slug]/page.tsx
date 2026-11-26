import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  CardLink,
  CheckList,
  CtaGroup,
  PageHero,
  Section,
  SectionHead,
  WhatsAppIcon,
} from "@/components/ui";
import { business, featuredServices, getTown, towns } from "@/lib/business";
import type { PhotoKey } from "@/lib/photos";
import {
  breadcrumbSchema,
  faqSchema,
  townServiceSchema,
  townFaqs,
} from "@/lib/schema";

export function generateStaticParams() {
  return towns.map((t) => ({ slug: t.slug }));
}

/** See the note in services/[slug]/page.tsx — same reasoning applies here. */
export const instant = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const town = getTown(slug);
  if (!town) return { title: "Area not found" };
  return {
    title: `Taxi in ${town.name} | Gatwick Transfers`,
    description: `${town.summary} Available ${business.hours}. Book online or call ${business.phone}.`,
    alternates: { canonical: `/areas/${town.slug}` },
    openGraph: {
      title: `Taxi in ${town.name} | ${business.name}`,
      description: town.summary,
      url: `/areas/${town.slug}`,
    },
  };
}

export default async function TownPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const town = getTown(slug);
  if (!town) notFound();

  const faqs = townFaqs(town);
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(townServiceSchema(town)),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(faqs)) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbSchema([
              { name: "Home", path: "/" },
              { name: "Areas we cover", path: "/areas" },
              { name: town.name, path: `/areas/${town.slug}` },
            ]),
          ),
        }}
      />

      <PageHero
        eyebrow={`${town.name.toUpperCase()}, ${business.addressRegion.toUpperCase()}`}
        photo={town.photo as PhotoKey}
        title={`Taxi in ${town.name} — local journeys and Gatwick transfers`}
        lede={town.summary}
        trail={[
          { name: "Home", path: "/" },
          { name: "Areas we cover", path: "/areas" },
          { name: town.name, path: `/areas/${town.slug}` },
        ]}
      >
        <CtaGroup
          bookingUrl={business.bookingUrl}
          phone={business.phone}
          phoneHref={business.phoneHref}
          tone="onDark"
        />
      </PageHero>

      {/* Answer-engine block: the direct answer, high on the page. */}
      <Section>
        <div className="grid gap-9 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
          <div className="grid gap-6">
            <div className="rounded-sm border border-primary bg-mist/40 p-6">
              <h2 className="text-base font-bold">Do you cover {town.name}?</h2>
              <p className="mt-3 text-base">
                Yes. {business.name} provides local taxi journeys in {town.name}
                {" "}and the surrounding local area, and takes bookings for journeys
                to Gatwick Airport. The service is available {business.hours}.
                Book online, or call or text{" "}
                <a
                  href={business.phoneHref}
                  className="font-semibold text-primary underline"
                >
                  {business.phone}
                </a>
                .
              </p>
            </div>

            {town.body.map((para) => (
              <p key={para.slice(0, 40)} className="text-base">
                {para}
              </p>
            ))}

            {town.nearby.length > 0 ? (
              <div>
                <h2 className="text-lg font-bold">
                  Also covering, around {town.name}
                </h2>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {town.nearby.map((n) => (
                    <li
                      key={n}
                      className="rounded-lg border border-line px-3 py-2 text-sm text-muted"
                    >
                      {n}
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>

          <aside className="rounded-lg border border-line bg-surface p-6 shadow-sm lg:sticky lg:top-[96px]">
            <h2 className="text-lg font-bold">Taxi options in {town.name}</h2>
            <ul className="mt-4 grid gap-3">
              {[
                "Local taxi journeys",
                "Gatwick Airport transfers",
                "Saloon, estate and MPV vehicles",
                "6-, 7- and 8-seat options",
              ].map((journey) => (
                <li
                  key={journey}
                  className="flex items-baseline justify-between gap-4 border-b border-line pb-3 last:border-0 last:pb-0"
                >
                  <span className="text-sm font-medium">{journey}</span>
                </li>
              ))}
            </ul>
            <p className="mt-4 border-t border-line pt-4 text-sm">
              <span className="block font-bold">Opening hours</span>
              <span className="mt-1 block text-muted">
                Monday to Sunday: 24 hours
              </span>
            </p>
            <div className="mt-6 border-t border-line pt-6">
              <CtaGroup
                className="sm:flex-col"
                size="lg"
                bookingUrl={business.bookingUrl}
                phone={business.phone}
                phoneHref={business.phoneHref}
              />
              <p className="mt-4 flex items-start gap-2 text-xs text-muted">
                <WhatsAppIcon className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                Or WhatsApp{" "}
                <a
                  href={business.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-primary underline"
                >
                  {business.whatsapp}
                </a>
              </p>
            </div>
          </aside>
        </div>
      </Section>

      <Section ground="mist">
        <SectionHead
          eyebrow={`SERVICES IN ${town.name.toUpperCase()}`}
          title={`What we do in ${town.name}`}
          lede={`Local taxi journeys and Gatwick Airport transfers are available from ${town.name}.`}
        />
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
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
      </Section>

      <Section>
        <div className="grid gap-9 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
          <div>
            <SectionHead
              eyebrow="QUESTIONS"
              title={`Booking a taxi in ${town.name}`}
            />
            <CheckList
              className="mt-7"
              items={[
                `Available ${business.hours}`,
                "Book online, by phone, text or app",
                "Local journeys and Gatwick Airport transfers",
                "Saloon, estate and MPV vehicles",
              ]}
            />
          </div>
          <div className="grid gap-3">
            {faqs.map((f) => (
              <details
                key={f.q}
                className="group rounded-lg border border-line bg-surface p-6 transition-[border-color] duration-150 ease-standard hover:border-primary"
              >
                <summary className="cursor-pointer list-none text-base font-bold marker:content-none">
                  <span className="flex items-start justify-between gap-4">
                    {f.q}
                    <span
                      aria-hidden="true"
                      className="mt-1 shrink-0 text-primary transition-transform duration-150 ease-standard group-open:rotate-45"
                    >
                      +
                    </span>
                  </span>
                </summary>
                <p className="mt-4 text-sm text-muted">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </Section>

      <Section ground="mist">
        <SectionHead
          eyebrow="SERVICE AREA"
          title="Check a pickup outside Uckfield"
          lede="Our local coverage includes Uckfield and the surrounding area. Contact us if you would like to check a pickup location."
        />
        <div className="mt-8">
          <Link
            href="/contact"
            className="rounded-sm text-sm font-semibold text-primary underline transition-colors duration-150 ease-standard hover:text-primary"
          >
            Contact Western Cars Uckfield
          </Link>
        </div>
      </Section>
    </>
  );
}
