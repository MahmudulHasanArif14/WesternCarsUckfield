import { QuoteForm } from "@/components/quote-form";
import {
  BookNowIcon,
  ButtonLink,
  CheckList,
  PageHero,
  PhoneIcon,
  Section,
  WhatsAppIcon,
} from "@/components/ui";
import { business } from "@/lib/business";
import { breadcrumbSchema } from "@/lib/schema";

export const metadata = {
  title: "Book a Uckfield Taxi",
  description: `Book a local taxi in Uckfield or a Gatwick transfer with ${business.name}. Book online or call or text ${business.phone}.`,
  alternates: { canonical: "/book" },
};

export default function BookPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbSchema([
              { name: "Home", path: "/" },
              { name: "Get a quote", path: "/book" },
            ]),
          ),
        }}
      />

      <PageHero
        eyebrow="BOOK A TAXI"
        photo="carSaloon"
        title="Arrange a taxi journey"
        lede={`Use our online booking service, or tell us about your journey and send an enquiry by WhatsApp. You can also call or text ${business.phone}.`}
        trail={[
          { name: "Home", path: "/" },
          { name: "Get a quote", path: "/book" },
        ]}
      />

      <Section>
        <div className="grid gap-9 lg:grid-cols-[1.2fr_0.8fr] lg:items-start">
          <div className="rounded-lg border border-line bg-surface p-6 shadow-sm md:p-10">
            <h2 className="text-lg font-bold">Your journey</h2>
            <p className="mt-2 mb-7 text-sm text-muted">
              Fields marked{" "}
              <span className="font-semibold text-primary">*</span> are required.
              Add any details that will help us understand your journey.
            </p>
            <QuoteForm />
          </div>

          <aside className="grid gap-6 lg:sticky lg:top-[96px]">
            <div className="rounded-sm border border-primary bg-mist/40 p-6">
              <h2 className="text-base font-bold">
                Know the journey? Book it now
              </h2>
              <p className="mt-2 text-sm text-muted">
                Use our online booking service to arrange a taxi journey.
              </p>
              <div className="mt-6 grid gap-3">
                <ButtonLink href={business.bookingUrl} size="lg">
                  <BookNowIcon />
                  Book online now
                </ButtonLink>
                <ButtonLink
                  href={business.phoneHref}
                  variant="outline"
                  size="lg"
                >
                  <PhoneIcon />
                  {business.phone}
                </ButtonLink>
                <ButtonLink
                  href={business.whatsappHref}
                  variant="outline"
                  size="lg"
                >
                  <WhatsAppIcon />
                  WhatsApp us
                </ButtonLink>
              </div>
              <p className="mt-4 text-xs text-muted">
                Use the form to send journey details to us through WhatsApp.
              </p>
            </div>

            <div className="rounded-lg border border-line bg-surface p-6">
              <h2 className="text-base font-bold">
                Vehicle options
              </h2>
              <CheckList
                className="mt-4 text-sm"
                items={[
                  "Saloon",
                  "Estate",
                  "MPV",
                  "6-, 7- and 8-seat options",
                ]}
              />
            </div>

            <div className="rounded-lg border border-line bg-surface p-6">
              <h2 className="text-base font-bold">
                Tell us about your journey
              </h2>
              <p className="mt-2 text-sm text-muted">
                Include your pickup, destination, date and passenger count so
                we can understand what you need.
              </p>
            </div>
          </aside>
        </div>
      </Section>
    </>
  );
}
