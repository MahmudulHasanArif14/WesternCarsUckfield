import Link from "next/link";
import {
  PageHero,
  PhoneIcon,
  Section,
  SectionHead,
  WhatsAppIcon,
} from "@/components/ui";
import { business } from "@/lib/business";
import { breadcrumbSchema } from "@/lib/schema";

export const metadata = {
  title: "Contact Western Cars Uckfield",
  description: `Contact ${business.name}: call ${business.phone} or WhatsApp ${business.whatsapp}. Answered ${business.hours}.`,
  alternates: { canonical: "/contact" },
};

const channels = [
  {
    key: "phone",
    label: "Call the office",
    value: business.phone,
    href: business.phoneHref,
    note: `Call or text us about a taxi journey. Available ${business.hours}.`,
    Icon: PhoneIcon,
    external: false,
  },
  {
    key: "whatsapp",
    label: "WhatsApp",
    value: business.whatsapp,
    href: business.whatsappHref,
    note: "Message us about a journey or booking.",
    Icon: WhatsAppIcon,
    external: true,
  },
];

export default function ContactPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbSchema([
              { name: "Home", path: "/" },
              { name: "Contact", path: "/contact" },
            ]),
          ),
        }}
      />

      <PageHero
        eyebrow="CONTACT"
        photo="carMpvSide"
        title="Get hold of us"
        lede={`Call or text ${business.phone}, or contact us online. Our taxi service is available ${business.hours}.`}
        trail={[
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ]}
      />

      <Section>
        <div className="grid gap-6 md:grid-cols-2">
          {channels.map(({ key, label, value, href, note, Icon, external }) => (
            <a
              key={key}
              href={href}
              {...(external
                ? { target: "_blank", rel: "noopener noreferrer" }
                : {})}
              className="group flex flex-col rounded-lg border border-line bg-surface p-6 transition-[border-color,box-shadow] duration-150 ease-standard hover:border-primary hover:shadow-sm"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-sm bg-mist/40 text-primary">
                <Icon />
              </span>
              <span className="mt-6 text-xs font-semibold tracking-[0.08em] text-muted">
                {label.toUpperCase()}
              </span>
              <span className="mt-2 text-lg font-bold break-words text-ink transition-colors duration-150 ease-standard group-hover:text-primary">
                {value}
              </span>
              <span className="mt-4 flex-1 text-sm text-muted">{note}</span>
              {external ? (
                <span className="sr-only">(opens in a new tab)</span>
              ) : null}
            </a>
          ))}
        </div>
      </Section>

      <Section ground="mist">
        <div className="grid gap-9 lg:grid-cols-2 lg:items-start">
          <div>
            <SectionHead
              eyebrow="WHEN WE ANSWER"
              title="Open 24/7, every day"
              lede={`Our taxi service is available ${business.hours}. Call or text us at any time to discuss a journey.`}
            />
            <dl className="mt-7 grid gap-4">
              {[
                ["Taxi bookings", "Online, by phone, text or app"],
                ["Gatwick transfers", "Book online or contact us"],
                ["Vehicle options", "Ask about saloon, estate and MPV vehicles"],
              ].map(([k, v]) => (
                <div
                  key={k}
                  className="grid gap-1 border-b border-line pb-4 last:border-0 last:pb-0"
                >
                  <dt className="text-sm font-semibold">{k}</dt>
                  <dd className="text-sm text-muted">{v}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="rounded-lg border border-line bg-surface p-6 shadow-sm">
            <h2 className="text-lg font-bold">
              Booking by phone? Have these ready
            </h2>
            <p className="mt-3 text-sm text-muted">
              These details help us understand the journey you want to book.
            </p>
            <ol className="mt-6 grid gap-4">
              {[
                "Pickup location and destination",
                "Date and pickup time",
                "Number of passengers",
                "Vehicle preference, if you have one",
              ].map((item, i) => (
                <li key={item} className="flex gap-4">
                  <span
                    aria-hidden="true"
                    className="flex h-7 w-7 shrink-0 items-center justify-center rounded-sm bg-primary text-xs font-bold text-surface"
                  >
                    {i + 1}
                  </span>
                  <span className="text-sm">{item}</span>
                </li>
              ))}
            </ol>
            <p className="mt-6 border-t border-line pt-6 text-sm text-muted">
              Would rather write it down?{" "}
              <Link
                href="/book"
                className="font-semibold text-primary underline transition-colors duration-150 ease-standard hover:text-primary"
              >
                Use the quote form
              </Link>{" "}
              and send your request to us by WhatsApp.
            </p>
          </div>
        </div>
      </Section>

      <Section>
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-stretch">
          <div className="overflow-hidden rounded-lg border border-line bg-mist shadow-sm">
            <iframe
              title={`Map showing ${business.addressLocality}, East Sussex`}
              src={business.mapEmbedUrl}
              width="100%"
              height="420"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="block border-0"
            />
          </div>
          <div className="rounded-lg border border-line bg-surface p-6 shadow-sm md:p-8">
            <h2 className="text-2xl font-bold">Our Uckfield service area</h2>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              {business.addressLocality}, {business.addressRegion}<br />
              United Kingdom
            </p>
            <div className="mt-6 grid gap-3">
              <a
                href={business.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-primary underline"
              >
                Google profile and reviews
              </a>
              <a
                href={business.trustpilotUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-primary underline"
              >
                Leave a Trustpilot review
              </a>
              <a
                href={business.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-primary underline"
              >
                Visit us on Facebook
              </a>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
