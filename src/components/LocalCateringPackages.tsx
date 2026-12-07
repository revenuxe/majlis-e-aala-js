"use client";

import { usePlan } from "@/lib/plan-store";
import { FeaturedCateringPackages } from "./CateringContent";
import { JourneyHeading } from "./CateringJourney";
import { ArrowRight } from "lucide-react";

export function LocalCateringPackages({ area }: { area?: string }) {
  const { plan, update } = usePlan();
  return (
    <section id="choose-package" className="scroll-mt-24">
      <div className="mx-auto max-w-[1280px] px-5 pt-8 sm:px-8 sm:pt-12">
        <JourneyHeading
          step={2}
          label="Choose your menu"
          title="Now find a package for your gathering."
        >
          <p>
            Set your date and expected guest count, then compare the dishes and inclusions below.
            The amounts update with your guest count, so you have a clear starting point.
          </p>
        </JourneyHeading>
        <label className="mt-5 flex flex-col gap-2 rounded-[18px] border border-border bg-surface/70 p-4 sm:flex-row sm:items-center sm:justify-between">
          <span>
            <span className="block text-[14px] font-semibold">When is your event?</span>
            <span className="mt-1 block text-[12px] text-muted-foreground">
              Optional for now. Set your guest count below to compare packages.
            </span>
          </span>
          <input
            type="date"
            aria-label="Event date"
            value={plan.date}
            onChange={(event) => update({ date: event.target.value })}
            className="h-12 min-w-0 rounded-xl border border-border bg-card px-3 text-[16px] sm:w-[220px]"
          />
        </label>
      </div>
      <FeaturedCateringPackages hideHeading {...(area ? { serviceArea: area } : {})} />
      <div className="mx-auto max-w-[1280px] px-5 pb-4 sm:px-8">
        <a
          href="#venue-and-quote"
          className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl border border-border bg-card px-4 text-[13px] font-semibold sm:w-auto"
        >
          Next: venue and quote details <ArrowRight size={15} className="shrink-0" />
        </a>
      </div>
    </section>
  );
}
