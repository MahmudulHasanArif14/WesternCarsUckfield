import Image from "next/image";
import { business } from "@/lib/business";
import { AppBadges, BookNowIcon, PhoneIcon } from "./ui";

/* ─────────────────────────────────────────────────────────────
   HomeHero
   Anatomy: full-bleed photograph → dark scrim → two columns.
   Left: brand H1, accent strapline, lede, phone, Book Online,
   app badges. Right: a drawn handset showing the booking screen.

   The handset is built from elements rather than shipped as a
   bitmap — it stays sharp at any density and costs no extra request.
   Server-rendered: every word is in the initial HTML.
   ───────────────────────────────────────────────────────────── */

export function HomeHero() {
  return (
    <section className="relative isolate flex min-h-[520px] items-center overflow-hidden bg-navy md:min-h-[600px]">
      <Image
        // src={photos.hero.src}
        src={"/redcars.png"}
        alt="A red car on a country road"
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-ink/70"
      />

      <div className="relative z-10 container-page grid w-full grid-cols-1 items-center gap-8 py-16 md:grid-cols-2">
        <div className="text-surface">
          <h1 className="mb-2 text-3xl leading-tight font-bold text-surface uppercase md:text-5xl">
            {business.name}
          </h1>
          <p className="mb-4 text-xl font-semibold text-accent md:text-2xl">
            {business.region} Taxi &amp; Private Hire
          </p>
          <p className="mb-5 text-base opacity-90 md:text-lg">
            Local taxi journeys in Uckfield and the surrounding area, plus
            transfers to Gatwick Airport. Book online, by phone, text or app —
            available {business.hours}.
          </p>

          <a
            href={business.phoneHref}
            className="mb-5 inline-flex items-center gap-2 rounded-sm text-2xl font-bold text-accent transition-opacity duration-150 ease-standard hover:opacity-80"
          >
            <PhoneIcon className="h-6 w-6" />
            {business.phone}
          </a>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href={business.bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-btn bg-accent px-6 py-3 text-sm font-bold text-surface transition-opacity duration-150 ease-standard hover:opacity-90"
            >
              <BookNowIcon />
              Book Online
            </a>
            <a
              href={business.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-btn border-2 border-surface/70 px-6 py-3 text-sm font-bold text-surface transition-colors duration-150 ease-standard hover:bg-surface hover:text-navy"
            >
              WhatsApp us
            </a>
          </div>

          <AppBadges appUrl={business.appUrl} className="mt-6" />
        </div>

        <div className="hidden justify-center md:flex">
          <Image
            src={"/hero.png"}
            alt="App mockup showing a booking screen"
            width={420}
            height={460}
            className="rounded-[2rem] shadow-xl"
          />

        </div>
      </div>
    </section>
  );
}
