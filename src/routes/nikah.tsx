"use client";

import { CateringLandingHero } from "@/components/CateringLandingHero";

import { useRouter } from "@/lib/use-navigation-router";
import { CateringFAQs } from "@/components/CateringFAQs";
import { CateringPackageCard } from "@/components/CateringPackageCard";
import { PackageGuestCount } from "@/components/PackageGuestCount";
import { EventPlanningContent, OccasionServiceGuides } from "@/components/CateringContent";
import { occasionPackagesUrl } from "@/lib/occasion-url";
import {
  ArrowRight,
  Check,
  ClipboardCheck,
  CookingPot,
  HeartHandshake,
  MapPin,
  Menu,
  Sparkles,
  UtensilsCrossed,
  Users,
} from "lucide-react";
import { useMemo } from "react";
import kebabImg from "@/assets/cat-kebabs.jpg";
import weddingImg from "@/assets/editorial-wedding.jpg";
import { packageSupportsOccasion, type CateringPackage } from "@/lib/data";
import { usePlan } from "@/lib/plan-store";
import { Button, SectionHeader, cx } from "@/components/ui-kit";

const WHATSAPP = "https://wa.me/919886285028";

function imageSrc(asset: string | { src: string }) {
  return typeof asset === "string" ? asset : asset.src;
}

const highlights = [
  "Traditional Muslim flavours",
  "Halal food",
  "Flexible packages",
  "Large gatherings",
];
const planning = [
  ["Guest count", Users],
  ["Quantity planning", ClipboardCheck],
  ["Menu balance", Menu],
  ["Food preparation", CookingPot],
  ["Buffet flow", UtensilsCrossed],
  ["Service", HeartHandshake],
] as const;
const care = [
  "Menu planning",
  "Guest count planning",
  "Food preparation",
  "Catering setup",
  "Service",
  "Replenishment",
];
const menuCategories = [
  "Welcome drinks",
  "Starters",
  "Main course",
  "Biryani",
  "Breads",
  "Sides",
  "Desserts",
  "Refreshments",
  "Fun food",
];
const faqs = [
  [
    "What catering packages do you offer for Nikah?",
    "The packages shown here are the current Nikah packages created by our catering team. Each has its own menu sections, and we can help you find the right starting point for your guest count.",
  ],
  [
    "Can I customise a Nikah package?",
    "Yes. Start with a package, then share your family preferences and requirements. Final menu changes are discussed with our catering team.",
  ],
  [
    "Do you provide Halal food for Nikah?",
    "Our Nikah menus are planned with Muslim celebrations in mind. Please share any specific family requirements when you request your quotation.",
  ],
  [
    "How much biryani is needed for 350 guests?",
    "A menu, portions, age mix, starters and other rice dishes all affect the final quantity. The planning guide provides a starting reference; the final quantity is confirmed with your complete menu.",
  ],
  [
    "What does 1 mann mean in catering?",
    "Mann is a traditional bulk-catering reference. In the package flow, each package clearly shows its guest serving reference so that estimates stay easy to understand.",
  ],
  [
    "Can I add a special groom or family table?",
    "Yes. Share this as an optional requirement with the team, and we will discuss the dishes and setup that suit your Nikah.",
  ],
  [
    "Do you cater for large Nikah gatherings?",
    "We plan catering around the guest count and menu requirements. Share your date, venue area and estimated guests for guidance.",
  ],
  [
    "How can I get a Nikah catering quotation?",
    "Use any ‘Plan’ or ‘Quote’ button on this page to begin, or talk to our team on WhatsApp with your event date, venue and guest count.",
  ],
] as const;

export default function NikahPage() {
  const router = useRouter();
  const { occasions, packages, plan, update } = usePlan();
  const nikah = occasions.find((item) => item.name.trim().toLowerCase() === "nikah");
  const nikahPackages = useMemo(
    () => packages.filter((item) => Boolean(nikah) && packageSupportsOccasion(item, nikah!.id)),
    [nikah, packages],
  );

  const startPlanning = () => {
    update({ occasion: nikah?.id ?? plan.occasion, mode: "package" });
    router.push(nikah ? occasionPackagesUrl(nikah) : "/contact");
  };
  const choosePackage = (pkg: CateringPackage) => {
    update({
      occasion: nikah?.id ?? pkg.eventCategoryId ?? plan.occasion,
      packageId: pkg.id,
      items: [],
      mode: "package",
      foodPreference: pkg.foodPreference ?? "mixed",
      services: pkg.includedServices ?? [],
    });
    router.push("/plan?step=6");
  };

  return (
    <main className="overflow-x-clip pb-8 lg:pb-0">
      <CateringLandingHero
        title="Nikah Catering in Bangalore"
        occasion="nikah"
        eyebrow="Your Nikah celebration"
        actionHref="#nikah-packages"
      />

      <Section className="pt-12">
        <SectionHeader
          eyebrow="Thoughtful hospitality"
          title="Made for the Moments That Bring Families Together."
          subtitle="Traditional flavours, generous hospitality and thoughtfully planned Muslim wedding catering for your Nikah celebration in Bangalore. Majlis E Aala plans the meal around your guest count and the dishes your family wants to share."
        />
        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {highlights.map((item) => (
            <div
              key={item}
              className="rounded-[18px] border border-border bg-card p-4 text-[13px] font-semibold shadow-card"
            >
              <Check className="mb-3 h-4 w-4 text-gold" />
              {item}
            </div>
          ))}
        </div>
      </Section>

      <Section className="py-5">
        <div className="grid gap-5 rounded-[24px] border border-border bg-card p-6 sm:grid-cols-[.8fr_1.2fr] sm:items-center sm:p-8">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-champagne text-gold">
            <MapPin className="h-5 w-5" />
          </div>
          <div>
            <p className="eyebrow">Bangalore Nikah catering</p>
            <h2 className="mt-2 font-display text-[32px] leading-none">
              Planned Around Your Venue, Guest List and Menu.
            </h2>
            <p className="mt-3 max-w-2xl text-[14px] leading-relaxed text-muted-foreground">
              Share your Nikah date, Bengaluru venue area, pincode and expected guests. We can then
              guide the package, food selections and catering requirements around your gathering
              instead of making you fit a fixed template.
            </p>
          </div>
        </div>
      </Section>

      <Section className="py-5">
        <div className="grid overflow-hidden rounded-[24px] border border-gold/30 bg-champagne/25 sm:grid-cols-[.8fr_1.2fr]">
          <div className="p-6 sm:p-9">
            <p className="eyebrow">Halal-first</p>
            <h2 className="mt-3 font-display text-[34px] leading-[1.02]">
              Halal Food. Thoughtfully Prepared for Your Nikah.
            </h2>
          </div>
          <div className="grid gap-px bg-gold/20 sm:grid-cols-3">
            {[
              ["Halal-first", "Menus planned with Muslim celebrations in mind."],
              ["Traditional", "Familiar dishes that belong at a memorable Nikah feast."],
              [
                "Family confidence",
                "Food planned with the expectations of a Muslim gathering in mind.",
              ],
            ].map(([title, copy]) => (
              <div className="bg-card p-5" key={title}>
                <p className="text-[14px] font-semibold">{title}</p>
                <p className="mt-2 text-[13px] leading-relaxed text-muted-foreground">{copy}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section>
        <SectionHeader
          eyebrow="The details matter"
          title="A Nikah Feast Takes More Than a Menu."
          subtitle="When you are serving dozens or hundreds of guests, quantities, timing, preparation, service and menu balance all matter."
        />
        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
          {planning.map(([title, Icon], index) => (
            <div key={title} className="rounded-[18px] border border-border bg-card p-4">
              <Icon className="h-5 w-5 text-gold" />
              <p className="mt-7 text-[11px] font-bold tracking-[.14em] text-muted-text">
                0{index + 1}
              </p>
              <p className="mt-1 text-[15px] font-semibold">{title}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section id="nikah-packages" className="scroll-mt-6">
        <SectionHeader
          eyebrow="Nikah packages"
          title="Choose Your Nikah Feast"
          subtitle="Explore the current Nikah packages, from elegant essentials to a grand celebration spread."
        />
        {nikahPackages.length > 0 && <PackageGuestCount />}
        {nikahPackages.length ? (
          <>
            <div className="no-scrollbar -mx-5 mt-6 flex snap-x snap-mandatory items-stretch gap-3 overflow-x-auto px-5 pb-4 md:mx-0 md:grid md:grid-cols-2 md:gap-5 md:overflow-visible md:px-0 xl:grid-cols-3">
              {nikahPackages.map((pkg) => (
                <div
                  key={pkg.id}
                  className="w-[86%] max-w-[340px] shrink-0 snap-start md:w-auto md:max-w-none"
                >
                  <CateringPackageCard
                    pkg={pkg}
                    guests={plan.guests}
                    onChoose={() => choosePackage(pkg)}
                  />
                </div>
              ))}
            </div>
          </>
        ) : (
          <div className="mt-6 rounded-[20px] border border-border bg-card p-6">
            <p className="font-semibold">Nikah packages are being prepared.</p>
            <p className="mt-2 text-[14px] text-muted-foreground">
              Tell us your guest count and menu preferences for a tailored Nikah quotation.
            </p>
            <Button className="mt-5" onClick={() => startPlanning()}>
              Get a custom quote
            </Button>
          </div>
        )}
      </Section>

      <Section className="py-5">
        <div className="rounded-[24px] bg-primary p-6 text-primary-foreground sm:flex sm:items-center sm:justify-between sm:gap-8 sm:p-9">
          <div>
            <p className="eyebrow text-gold">Need a little guidance?</p>
            <h2 className="mt-2 font-display text-[34px]">
              Not Sure Which Package Fits Your Nikah?
            </h2>
            <p className="mt-2 max-w-xl text-[14px] leading-relaxed text-primary-foreground/75">
              Tell us your guest count and celebration details. We’ll help you choose a menu that
              fits your gathering.
            </p>
          </div>
          <div className="mt-5 grid gap-3 sm:mt-0">
            <Button variant="champagne" onClick={() => startPlanning()}>
              Help Me Choose
            </Button>
            <a
              href={WHATSAPP}
              target="_blank"
              rel="noreferrer"
              className="text-center text-[14px] font-semibold underline underline-offset-4"
            >
              Get a Custom Quote
            </a>
          </div>
        </div>
      </Section>

      <EventPlanningContent kind="nikah" />

      <Section>
        <SectionHeader
          eyebrow="Flexible by design"
          title="Make the Menu Yours."
          subtitle="Start with a package and customise the dishes around your celebration."
        />
        <div className="mt-6 flex flex-wrap gap-2">
          {menuCategories.map((item) => (
            <span
              className="rounded-full border border-border bg-card px-4 py-2.5 text-[13px] font-medium"
              key={item}
            >
              {item}
            </span>
          ))}
        </div>
        <Button className="mt-6" onClick={() => startPlanning()}>
          Explore Packages <ArrowRight className="h-4 w-4" />
        </Button>
      </Section>

      <Section className="py-5">
        <div className="relative isolate overflow-hidden rounded-[24px] bg-soft-black p-6 text-primary-foreground sm:p-10">
          <img
            src={imageSrc(kebabImg)}
            alt="Special dishes for the groom and family table"
            className="absolute inset-0 -z-10 h-full w-full object-cover opacity-25"
          />
          <p className="eyebrow text-gold">Optional</p>
          <h2 className="mt-3 font-display text-[36px]">
            Something Special for the Groom & Family.
          </h2>
          <p className="mt-3 max-w-xl text-[14px] leading-relaxed text-primary-foreground/80">
            Ask about a special table for the groom and family. Dish choices and setup can be
            planned around your celebration.
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            {[
              "Mutton Mandi",
              "Fish Fry",
              "Mutton Chops",
              "Tandoori Chicken",
              "Kalmi Chicken",
              "Leg Fry",
            ].map((item) => (
              <span
                className="rounded-full border border-white/20 bg-white/10 px-3 py-2 text-[12px]"
                key={item}
              >
                {item}
              </span>
            ))}
          </div>
          <a
            className="mt-6 inline-flex h-12 items-center rounded-[12px] bg-card px-5 text-[14px] font-semibold text-foreground"
            href={WHATSAPP}
            target="_blank"
            rel="noreferrer"
          >
            Ask About the Special Table
          </a>
        </div>
      </Section>

      <Section>
        <SectionHeader
          eyebrow="Catering, coordinated"
          title="From the First Menu Choice to the Final Plate."
        />
        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
          {care.map((item, index) => (
            <div key={item} className="rounded-[18px] border border-border bg-card p-4">
              <p className="text-[11px] font-bold tracking-[.16em] text-gold">0{index + 1}</p>
              <p className="mt-5 text-[15px] font-semibold">{item}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section className="py-5">
        <div className="rounded-[24px] border border-border bg-card p-6 sm:p-9">
          <SectionHeader eyebrow="Simple, clear planning" title="How It Works" />
          <ol className="mt-7 grid gap-5 sm:grid-cols-4">
            {[
              ["Share Your Details", "Date, venue and guest count."],
              ["Choose Your Package", "Pick a starting menu."],
              ["Send your request", "Share contact and venue details."],
              ["Celebrate", "We coordinate the catering."],
            ].map(([title, copy], index) => (
              <li key={title}>
                <p className="text-[12px] font-bold tracking-[.18em] text-gold">0{index + 1}</p>
                <p className="mt-3 font-semibold">{title}</p>
                <p className="mt-1 text-[13px] text-muted-foreground">{copy}</p>
              </li>
            ))}
          </ol>
          <Button className="mt-8" onClick={() => startPlanning()}>
            Start Planning My Nikah
          </Button>
        </div>
      </Section>

      <Section>
        <SectionHeader
          eyebrow="Why Majlis E Aala"
          title="Why Families Choose Majlis E Aala for Their Nikah"
        />
        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {[
            "Halal food",
            "Traditional Muslim flavours",
            "Flexible packages",
            "Thoughtful quantity planning",
            "Large gathering experience",
            "Personalised menus",
          ].map((item) => (
            <div
              className="flex items-center gap-3 rounded-[18px] border border-border bg-card p-4"
              key={item}
            >
              <Sparkles className="h-4 w-4 text-gold" />
              <span className="text-[14px] font-semibold">{item}</span>
            </div>
          ))}
        </div>
      </Section>

      <Section className="py-5">
        <div className="grid overflow-hidden rounded-[24px] border border-border bg-card sm:grid-cols-2">
          <img
            src={imageSrc(weddingImg)}
            alt="A shared Nikah feast with family and guests"
            loading="lazy"
            className="h-64 w-full object-cover sm:h-full"
          />
          <div className="p-6 sm:p-10">
            <p className="eyebrow">Nikah food experience</p>
            <h2 className="mt-3 font-display text-[38px] leading-[1.02]">
              The Feast Becomes Part of the Memory.
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">
              Long after the Nikah is over, people remember the conversations, the laughter, the
              aroma of the biryani and the meal shared with family.
            </p>
          </div>
        </div>
      </Section>

      <Section>
        <SectionHeader eyebrow="Helpful answers" title="Nikah Catering FAQs" />
        <CateringFAQs items={faqs} />
      </Section>

      <OccasionServiceGuides exclude="nikah" />
      <Section className="pb-8">
        <div className="rounded-[26px] bg-primary p-7 text-center text-primary-foreground sm:p-11">
          <p className="eyebrow text-gold">Nikah catering in Bangalore</p>
          <h2 className="mt-3 font-display text-[42px] leading-none">
            Let’s Plan Your Nikah Feast.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-[15px] leading-relaxed text-primary-foreground/75">
            Tell us your date, venue and guest count. We’ll help you shape the menu around your
            celebration.
          </p>
          <div className="mt-7 grid gap-3 sm:flex sm:justify-center">
            <Button size="lg" variant="champagne" onClick={() => startPlanning()}>
              Get My Nikah Quote
            </Button>
            <a
              href={WHATSAPP}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-14 items-center justify-center rounded-[12px] border border-white/30 px-6 text-[16px] font-semibold"
            >
              Talk to Our Team
            </a>
          </div>
        </div>
      </Section>
    </main>
  );
}

function Section({
  children,
  className = "",
  id,
}: {
  children: React.ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <section id={id} className={`mx-auto max-w-[1280px] px-5 py-12 sm:px-8 sm:py-16 ${className}`}>
      {children}
    </section>
  );
}
