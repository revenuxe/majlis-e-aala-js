"use client";

import Link from "next/link";
import { OccasionImage } from "./OccasionImage";
import { ArrowRight, ArrowUpRight, ClipboardList, MapPin, UtensilsCrossed } from "lucide-react";
import { useRouter } from "@/lib/use-navigation-router";
import weddingImg from "@/assets/editorial-wedding.jpg";
import biryaniImg from "@/assets/cat-biryani.jpg";
import kebabImg from "@/assets/cat-kebabs.jpg";
import mainsImg from "@/assets/cat-mains.jpg";
import { cateringGuides, type CateringOccasion } from "@/lib/catering-content";
import { occasionPackagesUrl } from "@/lib/occasion-url";
import { usePlan } from "@/lib/plan-store";
import type { CateringPackage } from "@/lib/data";
import { CateringPackageCard } from "./CateringPackageCard";
import { PackageGuestCount } from "./PackageGuestCount";
import { SectionHeader } from "./ui-kit";

const sectionClass = "mx-auto max-w-[1280px] px-5 py-7 sm:px-8 sm:py-12";
const primaryLink =
  "inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-primary px-5 text-[14px] font-semibold text-primary-foreground transition-colors hover:bg-soft-black focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold sm:w-auto";

export function CateringOverview() {
  return (
    <section className={sectionClass} aria-labelledby="catering-introduction">
      <div className="grid grid-cols-[80px_minmax(0,1fr)] overflow-hidden rounded-[24px] border border-border bg-card shadow-card min-[375px]:grid-cols-[104px_minmax(0,1fr)] sm:grid-cols-[.9fr_1.1fr]">
        <div className="relative sm:row-span-2">
          <img
            src={weddingImg.src}
            alt="A banquet setting for a celebration"
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover"
          />
        </div>
        <div className="p-4 sm:p-8 sm:pb-5">
          <p className="text-[10px] font-semibold uppercase tracking-[.12em] text-muted-foreground sm:text-[11px]">
            About Majlis E Aala
          </p>
          <h2
            id="catering-introduction"
            className="mt-3 font-display text-[22px] leading-[1.1] min-[375px]:text-[28px] sm:text-[38px]"
          >
            Good food.
            <br />
            Good company.
          </h2>
          <p className="mt-3 text-[13px] leading-relaxed text-muted-foreground sm:text-[15px]">
            Halal catering for your Bengaluru celebrations. Explore the menus, then let our team
            help plan a meal your guests will enjoy.
          </p>
        </div>
        <div className="col-span-2 border-t border-border p-4 sm:col-span-1 sm:col-start-2 sm:border-0 sm:px-8 sm:pb-8 sm:pt-0">
          <Link
            href="/about"
            className="inline-flex min-h-12 w-full items-center justify-center gap-3 rounded-xl bg-primary px-4 text-[13px] font-semibold text-white sm:w-auto"
          >
            Meet Majlis E Aala <ArrowUpRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}

export function FeaturedCateringPackages({
  serviceArea,
  hideHeading = false,
}: { serviceArea?: string; hideHeading?: boolean } = {}) {
  const { packages, plan, update } = usePlan();
  const router = useRouter();
  const featured = [...packages]
    .sort((a, b) => Number(!!b.signature) - Number(!!a.signature))
    .slice(0, 3);
  if (!featured.length) return null;
  function choose(pkg: CateringPackage) {
    update({
      packageId: pkg.id,
      occasion: pkg.eventCategoryId ?? plan.occasion,
      mode: "package",
      items: [],
      foodPreference: pkg.foodPreference ?? "mixed",
      services: pkg.includedServices ?? [],
      ...(serviceArea ? { venue: { ...plan.venue, area: serviceArea } } : {}),
    });
    router.push("/plan?step=6");
  }
  return (
    <section
      className={hideHeading ? "mx-auto max-w-[1280px] px-5 pb-7 sm:px-8 sm:pb-12" : sectionClass}
      aria-labelledby="featured-catering-packages"
    >
      <div className={hideHeading ? "hidden" : "flex flex-wrap items-end justify-between gap-4"}>
        <div className="max-w-2xl">
          <p className="eyebrow">From our current catalogue</p>
          <h2
            id="featured-catering-packages"
            className="mt-2 font-display text-[30px] leading-tight sm:text-[38px]"
          >
            Find your starting spread.
          </h2>
          <p className="mt-3 text-[14px] leading-relaxed text-muted-foreground">
            Compare real menu inclusions and estimates for {plan.guests} guests. Your event page
            lets you change the date and guest count before choosing.
          </p>
        </div>
        <Link
          href="/packages"
          className="inline-flex min-h-11 items-center gap-2 text-[14px] font-semibold"
        >
          All catering packages <ArrowRight size={16} />
        </Link>
      </div>
      <PackageGuestCount />
      <p className="mt-4 text-[12px] text-muted-foreground md:hidden">
        Swipe to compare menus and prices <span aria-hidden="true">→</span>
      </p>
      <div
        role="region"
        aria-label="Compare catering packages"
        tabIndex={0}
        className="no-scrollbar -mx-5 mt-4 flex snap-x snap-mandatory scroll-px-5 items-stretch gap-3 overflow-x-auto px-5 pb-5 pt-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold sm:-mx-8 sm:scroll-px-8 sm:px-8 md:mx-0 md:grid md:grid-cols-2 md:gap-5 md:overflow-visible md:px-0 xl:grid-cols-3"
      >
        {featured.map((pkg) => (
          <div
            key={pkg.id}
            className="w-[86%] max-w-[340px] shrink-0 snap-start md:w-auto md:max-w-none"
          >
            <CateringPackageCard pkg={pkg} guests={plan.guests} onChoose={() => choose(pkg)} />
          </div>
        ))}
      </div>
    </section>
  );
}

export function OccasionServiceGuides({ exclude }: { exclude?: CateringOccasion }) {
  return (
    <section className={sectionClass} aria-labelledby={`occasion-guides-${exclude ?? "home"}`}>
      <p className="eyebrow">A different occasion. A thoughtful approach.</p>
      <h2
        id={`occasion-guides-${exclude ?? "home"}`}
        className="mt-2 font-display text-[30px] leading-tight sm:text-[38px]"
      >
        {exclude ? "Planning another gathering?" : "Catering that fits the celebration."}
      </h2>
      <p className="mt-3 max-w-2xl text-[14px] leading-relaxed text-muted-foreground">
        Explore menu ideas, hosting considerations and the next steps for your event.
      </p>
      <div
        className={`mt-5 grid grid-cols-2 gap-3 sm:gap-5 ${exclude ? "lg:grid-cols-3" : "lg:grid-cols-4"}`}
      >
        {(
          Object.entries(cateringGuides) as [
            CateringOccasion,
            (typeof cateringGuides)[CateringOccasion],
          ][]
        )
          .filter(([kind]) => kind !== exclude)
          .map(([kind, guide]) => (
            <Link
              key={kind}
              href={guide.path}
              className="group flex min-w-0 flex-col overflow-hidden rounded-[22px] border border-border bg-card shadow-card transition-transform hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
            >
              <div className="relative aspect-[4/3] overflow-hidden sm:aspect-[16/10]">
                <OccasionImage
                  kind={kind}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105 motion-reduce:transition-none"
                />
                <span className="absolute bottom-2 right-2 grid h-8 w-8 place-items-center rounded-full bg-card sm:h-10 sm:w-10">
                  <ArrowUpRight size={16} />
                </span>
              </div>
              <div className="flex flex-1 flex-col p-3.5 sm:p-5">
                <h3 className="font-display text-[21px] leading-tight sm:text-[26px]">
                  {guide.name}
                </h3>
                <p className="mb-3 mt-2 text-[12px] leading-relaxed text-muted-foreground sm:text-[14px]">
                  {guide.summary}
                </p>
                <span className="mt-auto text-[12px] font-semibold sm:text-[13px]">
                  Explore the guide <span aria-hidden="true">→</span>
                </span>
              </div>
            </Link>
          ))}
      </div>
    </section>
  );
}

export function EventPlanningContent({ kind }: { kind: CateringOccasion }) {
  const guide = cateringGuides[kind];
  const { occasions } = usePlan();
  const occasion = occasions.find(
    (item) =>
      item.name.toLowerCase() === (kind === "corporate" ? "corporate" : kind) ||
      (kind === "corporate" && item.name.toLowerCase().includes("corporate")),
  );
  const quoteUrl = `https://wa.me/919886285028?text=${encodeURIComponent(`Assalamu Alaikum! I would like to discuss ${guide.name} catering. Event date: , Guests: , Venue area: .`)}`;
  return (
    <>
      <section className={sectionClass} aria-labelledby={`${kind}-menu-planning`}>
        <div className="max-w-3xl">
          <p className="eyebrow">Plan the meal, not just the menu</p>
          <h2
            id={`${kind}-menu-planning`}
            className="mt-3 font-display text-[30px] leading-tight sm:text-[38px]"
          >
            {guide.title}
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">{guide.intro}</p>
        </div>
        <div className="mt-5 divide-y divide-border overflow-hidden rounded-[24px] border border-border bg-surface/60 md:grid md:grid-cols-3 md:divide-x md:divide-y-0">
          {guide.cards.map(([title, copy], index) => (
            <article key={title} className="relative p-5 pl-16 sm:p-6">
              <span className="absolute left-4 top-5 inline-flex h-8 w-8 items-center justify-center rounded-full bg-primary text-[12px] font-semibold text-white sm:static sm:h-10 sm:w-10">
                0{index + 1}
              </span>
              <h3 className="text-[16px] font-semibold sm:mt-5 sm:text-[17px]">{title}</h3>
              <p className="mt-2 text-[13px] leading-relaxed text-muted-foreground sm:text-[14px]">
                {copy}
              </p>
            </article>
          ))}
        </div>
      </section>
      <section className={sectionClass} aria-labelledby={`${kind}-quote-checklist`}>
        <div className="grid overflow-hidden rounded-[26px] border border-border bg-primary text-white shadow-card lg:grid-cols-2">
          <div className="p-5 sm:p-8">
            <p className="eyebrow">A quote you can understand</p>
            <h2
              id={`${kind}-quote-checklist`}
              className="mt-3 font-display text-[30px] leading-tight sm:text-[36px]"
            >
              What shapes your catering quote?
            </h2>
            <p className="mt-4 text-[14px] leading-relaxed text-white/70">{guide.quote}</p>
            <p className="mt-3 text-[14px] leading-relaxed text-white/70">
              Online amounts are estimates. Confirm the menu, quantities, included services, any
              additional charges and booking terms with our team before making arrangements.
            </p>
            <Link
              href="/blog/muslim-wedding-catering-bangalore-menu-guide"
              className="mt-5 inline-flex min-h-11 items-center gap-2 text-[14px] font-semibold"
            >
              Read our menu planning guide <ArrowRight size={16} />
            </Link>
          </div>
          <div className="bg-card p-5 text-foreground sm:p-8">
            <h3 className="text-[17px] font-semibold">Have these details ready</h3>
            <ul className="mt-5 space-y-5">
              {[
                [
                  ClipboardList,
                  "Date & expected guests",
                  "An estimate is fine to begin. Tell us when the meal should be served.",
                ],
                [
                  UtensilsCrossed,
                  "Your starting package",
                  "Include the package name and any dishes or requirements you want to discuss.",
                ],
                [
                  MapPin,
                  "Venue & service needs",
                  "Share the area, pincode, access details and available serving space.",
                ],
              ].map(([Icon, title, note]) => {
                const Visual = Icon as typeof MapPin;
                return (
                  <li key={String(title)} className="flex gap-3">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-border text-gold">
                      <Visual size={18} />
                    </span>
                    <div>
                      <p className="text-[14px] font-semibold">{String(title)}</p>
                      <p className="mt-1 text-[13px] leading-relaxed text-muted-foreground">
                        {String(note)}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ul>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Link
                href={occasion ? occasionPackagesUrl(occasion) : "/contact"}
                className={primaryLink}
              >
                {occasion ? "Explore event packages" : "Discuss your event"}
                <ArrowRight size={16} />
              </Link>
              <a
                href={quoteUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-12 w-full items-center justify-center rounded-xl border border-border px-4 text-[14px] font-semibold sm:w-auto"
              >
                Ask on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export function CateringMenuGuide() {
  const cards = [
    [
      "The centre of the meal",
      "Start with biryani or the main dish your guests look forward to. Compare its accompaniments and the rest of the package before adding extras.",
      biryaniImg,
    ],
    [
      "A little variety",
      "Starters and sides should give guests a useful choice. Review the named dishes in the menu, and discuss vegetarian or milder alternatives with the team.",
      kebabImg,
    ],
    [
      "The finishing touches",
      "Drinks, desserts and service details complete the experience. Check what is included in your selected package and what needs a separate quotation.",
      mainsImg,
    ],
  ] as const;
  return (
    <section className={sectionClass}>
      <SectionHeader
        eyebrow="From the menu to the meal"
        title="Choose a balanced spread, not just a longer menu."
        subtitle="For a wedding feast or a smaller family meal, start with the dishes that matter to your guests. Our package menus give you a practical starting point."
      />
      <div className="mt-5 grid gap-3 md:grid-cols-3 md:gap-5">
        {cards.map(([title, copy, image]) => (
          <article
            key={title}
            className="grid grid-cols-[92px_minmax(0,1fr)] overflow-hidden rounded-[20px] border border-border bg-card shadow-card md:block"
          >
            <img
              src={image.src}
              alt="Catering menu inspiration"
              loading="lazy"
              className="h-full min-h-32 w-full object-cover md:aspect-[16/9] md:min-h-0"
            />
            <div className="p-4 sm:p-5">
              <h3 className="font-display text-[22px] leading-tight sm:text-[26px]">{title}</h3>
              <p className="mt-2 text-[13px] leading-relaxed text-muted-foreground sm:text-[14px]">
                {copy}
              </p>
            </div>
          </article>
        ))}
      </div>
      <Link
        href="/blog/muslim-wedding-catering-bangalore-menu-guide"
        className="mt-6 inline-flex min-h-11 items-center gap-2 text-[14px] font-semibold"
      >
        Read the wedding menu & planning guide <ArrowRight size={16} />
      </Link>
    </section>
  );
}
