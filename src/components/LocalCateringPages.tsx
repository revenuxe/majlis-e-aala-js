import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check, ChevronDown, MapPin } from "lucide-react";
import { CateringLandingHero } from "./CateringLandingHero";
import { CateringAreaDirectory } from "./CateringAreaDirectory";
import { LocalCateringPackages } from "./LocalCateringPackages";
import { CateringFAQs } from "./CateringFAQs";
import { BusinessLocation } from "./BusinessLocation";
import { CateringJourneyNav, JourneyHeading } from "./CateringJourney";
import { areaFAQs, cateringAreas, type CateringArea } from "@/lib/catering-areas";
import { cateringComparisonPoints, cityCateringFAQs } from "@/lib/catering-city-content";
import { business, businessMapsUrl } from "@/lib/business";
import biryaniImage from "@/assets/cat-biryani.jpg";
import weddingImage from "@/assets/editorial-wedding.jpg";

const section = "mx-auto max-w-[1280px] px-5 py-8 sm:px-8 sm:py-12";
const chapter = `${section} scroll-mt-24`;

function EventChoiceLinks() {
  return (
    <div className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-4">
      {[
        ["Nikah", "Your wedding meal", "/nikah"],
        ["Walima", "A reception spread", "/walima"],
        ["Aqiqah", "A family gathering", "/aqiqah"],
        ["Corporate", "Meals for your team", "/corporate-events"],
      ].map(([title, note, href]) => (
        <Link
          key={href}
          href={href!}
          className="flex items-center justify-between gap-2 rounded-[18px] border border-border bg-card p-4 shadow-sm transition-colors hover:border-gold"
        >
          <span>
            <span className="block font-display text-[24px] leading-tight">{title}</span>
            <span className="mt-1 block text-[12px] text-muted-foreground">{note}</span>
          </span>
          <ArrowUpRight size={16} className="shrink-0 text-gold" />
        </Link>
      ))}
    </div>
  );
}

function NextChapter({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      className="mt-5 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl border border-border bg-card px-4 text-[13px] font-semibold sm:w-auto"
    >
      {children}
      <ArrowRight size={15} />
    </a>
  );
}

function EnquiryCTA({ area = "Bangalore" }: { area?: string }) {
  const whatsapp = `https://wa.me/${business.phone.replace("+", "")}?text=${encodeURIComponent(`Assalamu Alaikum! I am planning an event in ${area}. Date: , Guests: , Venue address: . Please help me with catering options.`)}`;
  return (
    <div className="mt-6 overflow-hidden rounded-[26px] border border-border bg-primary text-white shadow-card">
      <div className="bg-[radial-gradient(ellipse_at_top_right,rgba(184,154,98,0.22),transparent_70%)] p-5 sm:flex sm:items-center sm:justify-between sm:gap-8 sm:p-8">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[.14em] text-champagne">
            Your next step
          </p>
          <h3 className="mt-3 font-display text-[28px] leading-tight sm:text-[34px]">
            Tell us about your {area} gathering.
          </h3>
          <p className="mt-3 max-w-xl text-[14px] leading-relaxed text-white/75">
            Have a package in mind? Use its booking button above. Need help choosing? Message us
            with the date, venue and guest count.
          </p>
        </div>
        <div className="mt-5 flex w-full shrink-0 flex-col gap-3 sm:mt-0 sm:w-auto">
          <a
            href={whatsapp}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-champagne px-5 text-[14px] font-semibold text-primary sm:w-auto"
          >
            <img src="/whatsapp.svg" alt="" className="h-[18px] w-[18px]" />
            Discuss your event
          </a>
          <a
            href={`tel:${business.phone}`}
            className="inline-flex min-h-12 w-full items-center justify-center rounded-xl border border-white/30 px-4 text-[13px] font-semibold sm:w-auto"
          >
            Call {business.phoneDisplay}
          </a>
        </div>
      </div>
      <div className="border-t border-white/15 px-5 py-5 sm:flex sm:items-center sm:justify-between sm:gap-6 sm:px-8">
        <div>
          <p className="text-[12px] font-semibold text-champagne">Our Bengaluru address</p>
          <address className="mt-2 max-w-2xl text-[13px] not-italic leading-relaxed text-white/75">
            {business.address}
          </address>
        </div>
        <a
          href={businessMapsUrl}
          target="_blank"
          rel="noreferrer"
          className="mt-4 inline-flex min-h-12 w-full shrink-0 items-center justify-center gap-2 rounded-xl border border-white/30 px-4 text-[13px] font-semibold sm:mt-0 sm:w-auto"
        >
          <MapPin size={16} />
          Get directions
          <ArrowUpRight size={15} />
        </a>
      </div>
    </div>
  );
}

function BookingChapter({ area }: { area?: string }) {
  return (
    <section id="booking" className={chapter}>
      <JourneyHeading
        step={4}
        label="Bring the plan together"
        title="From a starting menu to a confirmed plan."
      >
        <p>
          Once the package and practical details look right, send your request. Here is what happens
          next, so you know exactly where your booking stands.
        </p>
      </JourneyHeading>
      <ol className="mt-5 divide-y divide-border overflow-hidden rounded-[22px] border border-border bg-surface/60 md:grid md:grid-cols-3 md:divide-x md:divide-y-0">
        {[
          [
            "Send your request",
            "Choose a package, sign in if needed, and share your contact and venue details. Your selected date and guest count carry into booking.",
          ],
          [
            "Review it with our team",
            "We check availability and discuss the menu, quantities, venue access and service needs. Any changes belong in the final proposal.",
          ],
          [
            "Agree the final quotation",
            "Review the full scope, applicable charges and booking terms. Sending the online request starts the enquiry; confirmation follows your agreement with the team.",
          ],
        ].map(([title, copy], index) => (
          <li key={title} className="flex gap-3 p-5 md:block">
            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-champagne text-[12px] font-semibold">
              {index + 1}
            </span>
            <div>
              <h3 className="text-[15px] font-semibold md:mt-4">{title}</h3>
              <p className="mt-2 text-[13px] leading-relaxed text-muted-foreground">{copy}</p>
            </div>
          </li>
        ))}
      </ol>
      <EnquiryCTA {...(area ? { area } : {})} />
    </section>
  );
}

function MoreAreas({ area }: { area?: CateringArea }) {
  const related = area
    ? cateringAreas.filter((item) => area.nearby.includes(item.slug))
    : cateringAreas;
  return (
    <section className={section}>
      <details className="group rounded-[20px] border border-border bg-card">
        <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-3 px-5 py-4 text-[14px] font-semibold [&::-webkit-details-marker]:hidden">
          {area
            ? "Planning somewhere else? Explore other areas"
            : "Find planning advice for your area"}
          <ChevronDown
            size={18}
            className="shrink-0 text-gold transition-transform group-open:rotate-180"
          />
        </summary>
        <CateringAreaDirectory
          areas={related}
          title={area ? "Other catering areas" : "Catering across Bengaluru"}
        />
      </details>
    </section>
  );
}

export function CateringCityPage() {
  return (
    <main>
      <CateringLandingHero
        title="Best Catering Services in Bangalore"
        description="A memorable meal starts with your guests. Explore Halal catering menus, compare package estimates and bring the event details together with Majlis E Aala."
      />
      <CateringJourneyNav />
      <section id="your-event" className={chapter}>
        <JourneyHeading
          step={1}
          label="Start with your gathering"
          title="First, picture the people around the table."
        >
          <p>
            A family lunch, a wedding reception and a company meal can need very different catering
            plans. Before comparing dishes, think about who is coming, when they will eat and what
            you want the meal to feel like.
          </p>
          <p>
            The best catering services in Bangalore for your event should make those choices easier.
            Begin with the occasion below for specific planning advice, or go straight to the
            packages if you already know your guest count.
          </p>
        </JourneyHeading>
        <EventChoiceLinks />
        <NextChapter href="#choose-package">Next: compare packages</NextChapter>
      </section>
      <LocalCateringPackages />
      <section id="venue-and-quote" className={chapter}>
        <JourneyHeading
          step={3}
          label="Make the menu work for your venue"
          title="A good spread needs a practical serving plan."
        >
          <p>
            Now that you have seen the menus, consider how the meal will happen. Share the venue
            address, serving space, access times and meal window. These details help us review the
            complete catering scope rather than just the food.
          </p>
        </JourneyHeading>
        <div className="mt-5 grid overflow-hidden rounded-[24px] border border-border bg-card shadow-card md:grid-cols-[.8fr_1.2fr]">
          <div className="relative h-44 md:h-auto">
            <img
              src={biryaniImage.src}
              alt="Biryani and accompaniments as menu inspiration"
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>
          <div className="p-5 sm:p-7">
            <h3 className="font-display text-[26px] leading-tight">
              Keep the meal balanced, and the quote clear.
            </h3>
            <p className="mt-3 text-[14px] leading-relaxed text-muted-foreground">
              Start with the main dish guests look forward to, then compare starters, sides and
              desserts as part of the complete meal. Mention vegetarian guests, ingredient concerns
              and family preferences before the menu is finalised.
            </p>
            <p className="mt-3 text-[14px] leading-relaxed text-muted-foreground">
              Each package has an included guest range and service scope. Ask the team to confirm
              how your headcount, venue setup, equipment and staffing affect the final amount. All
              applicable charges and booking terms should be clear in the written quotation.
            </p>
            <Link
              href="/blog/muslim-wedding-catering-bangalore-menu-guide"
              className="mt-4 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border border-border px-4 text-[13px] font-semibold sm:w-auto"
            >
              Read the menu planning guide
              <ArrowUpRight size={15} />
            </Link>
          </div>
        </div>
        <div className="mt-5">
          <h3 className="text-[16px] font-semibold">
            Want to compare the details? Start with these questions.
          </h3>
          <div className="mt-3 grid gap-2 sm:grid-cols-2">
            {cateringComparisonPoints.map(([title, copy]) => (
              <details key={title} className="group rounded-[15px] border border-border bg-card">
                <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 px-4 py-3 text-[13px] font-semibold [&::-webkit-details-marker]:hidden">
                  {title}
                  <ChevronDown size={15} className="shrink-0 text-gold group-open:rotate-180" />
                </summary>
                <p className="border-t border-border px-4 py-3 text-[13px] leading-relaxed text-muted-foreground">
                  {copy}
                </p>
              </details>
            ))}
          </div>
        </div>
        <NextChapter href="#booking">Next: confirm your catering plan</NextChapter>
      </section>
      <BookingChapter />
      <section className={section}>
        <p className="eyebrow">Anything else on your mind?</p>
        <h2 className="mt-3 font-display text-[30px] leading-tight sm:text-[38px]">
          A few answers before you decide.
        </h2>
        <CateringFAQs items={cityCateringFAQs} />
      </section>
      <MoreAreas />
    </main>
  );
}

export function CateringAreaPage({ area }: { area: CateringArea }) {
  return (
    <main>
      <nav
        aria-label="Breadcrumb"
        className="mx-auto flex max-w-[1280px] flex-wrap items-center gap-2 px-5 pt-4 text-[12px] text-muted-foreground sm:px-8"
      >
        <Link href="/">Home</Link>
        <span aria-hidden="true">/</span>
        <Link href="/catering-areas">Catering areas</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{area.name}</span>
      </nav>
      <CateringLandingHero
        title={`Catering Services in ${area.name}`}
        description={area.intro}
        eyebrow={`Halal catering in ${area.name}, Bengaluru`}
      />
      <CateringJourneyNav />
      <section id="your-event" className={chapter}>
        <JourneyHeading step={1} label="Start with your gathering" title={area.headline}>
          <p>
            Think about the people you are inviting and the meal you want to share. Is it a family
            lunch, a wedding reception or a company gathering? That gives the catering team a useful
            starting point for your {area.name} event.
          </p>
          <p>
            You do not need every detail settled today. An approximate guest count and a preferred
            date are enough to begin comparing menus. If you want advice for a particular occasion,
            choose a guide below.
          </p>
        </JourneyHeading>
        <EventChoiceLinks />
        <NextChapter href="#choose-package">Next: compare packages</NextChapter>
      </section>
      <LocalCateringPackages area={area.name} />
      <section id="venue-and-quote" className={chapter}>
        <JourneyHeading
          step={3}
          label="Venue and service details"
          title="Now picture how the meal will be served."
        >
          <p>{area.planning}</p>
        </JourneyHeading>
        <div className="mt-5 grid overflow-hidden rounded-[24px] border border-border bg-card shadow-card md:grid-cols-[.8fr_1.2fr]">
          <div className="relative h-44 md:h-auto">
            <img
              src={weddingImage.src}
              alt="A banquet arrangement for a celebration"
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>
          <div className="p-5 sm:p-7">
            <h3 className="font-display text-[26px] leading-tight">
              Let the guest list guide the menu.
            </h3>
            <p className="mt-3 text-[14px] leading-relaxed text-muted-foreground">{area.menu}</p>
            <p className="mt-3 text-[14px] leading-relaxed text-muted-foreground">
              Review the named dishes and included services before selecting. Package bookings from
              this page retain {area.name} as the event area, and you can add the exact venue
              details before sending the request.
            </p>
          </div>
        </div>
        <div className="mt-5">
          <h3 className="text-[16px] font-semibold">
            Before we confirm the quote, check these details.
          </h3>
          <div className="mt-3 divide-y divide-border overflow-hidden rounded-[20px] border border-border bg-surface/60 md:grid md:grid-cols-3 md:divide-x md:divide-y-0">
            {area.checklist.map(([title, copy]) => (
              <article key={title} className="flex gap-3 p-4 md:block">
                <Check size={16} className="mt-1 shrink-0 text-halal" />
                <div>
                  <h4 className="text-[14px] font-semibold md:mt-3">{title}</h4>
                  <p className="mt-2 text-[13px] leading-relaxed text-muted-foreground">{copy}</p>
                </div>
              </article>
            ))}
          </div>
          <p className="mt-3 text-[13px] leading-relaxed text-muted-foreground">
            The online amount is an estimate. Your final quote brings together the selected menu,
            quantities, venue arrangements and any additional service requirements.
          </p>
        </div>
        <NextChapter href="#booking">Next: how booking works</NextChapter>
      </section>
      <BookingChapter area={area.name} />
      <section className={section}>
        <p className="eyebrow">A little more clarity</p>
        <h2 className="mt-3 font-display text-[30px] leading-tight sm:text-[38px]">
          Questions about your {area.name} event?
        </h2>
        <CateringFAQs items={areaFAQs(area)} />
      </section>
      <MoreAreas area={area} />
    </main>
  );
}

export function CateringAreasPage() {
  return (
    <main>
      <CateringLandingHero
        title="Catering Across Bangalore"
        eyebrow="Find your catering area"
        actionHref="#catering-area-list"
        actionLabel="Find your area"
      />
      <section className={section}>
        <p className="eyebrow">Bengaluru catering enquiries</p>
        <h2 className="mt-3 font-display text-[30px] leading-tight sm:text-[40px]">
          Start with your venue.
        </h2>
        <p className="mt-4 max-w-3xl text-[15px] leading-relaxed text-muted-foreground">
          Start with the place where your gathering will happen. Choose an area below to explore a
          menu, set your guest count and work through the venue details in a clear order.
        </p>
        <p className="mt-3 max-w-3xl text-[14px] leading-relaxed text-muted-foreground">
          Our business is based in HBR Layout 5th Block. Share the exact venue address, date and
          expected guests so our team can confirm availability and the arrangements for your event.
        </p>
        <Link
          href="/best-catering-services-in-bangalore"
          className="mt-4 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl border border-border bg-card px-4 text-[13px] font-semibold sm:w-auto"
        >
          Need help choosing catering? Start here
          <ArrowRight size={16} />
        </Link>
      </section>
      <div id="catering-area-list" className="scroll-mt-24">
        <CateringAreaDirectory />
      </div>
      <BusinessLocation />
      <section className={section}>
        <div className="flex items-start gap-3 rounded-[20px] border border-border bg-surface/60 p-5">
          <MapPin size={20} className="mt-1 shrink-0 text-gold" />
          <div>
            <h2 className="text-[17px] font-semibold">Can't find your venue area?</h2>
            <p className="mt-2 text-[14px] leading-relaxed text-muted-foreground">
              Send us the address and event details. Our team can review the location and confirm
              whether suitable catering arrangements are available.
            </p>
            <Link
              href="/contact"
              className="mt-3 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl border border-border bg-card px-4 text-[13px] font-semibold sm:w-auto"
            >
              Contact the catering team
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
