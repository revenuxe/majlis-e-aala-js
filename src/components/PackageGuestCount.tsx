"use client";

import { usePlan } from "@/lib/plan-store";
import { QuantitySelector, cx } from "./ui-kit";

export function PackageGuestCount() {
  const { plan, update } = usePlan();
  return (
    <div className="mt-5 rounded-[20px] border border-border bg-surface/70 p-4 sm:flex sm:items-center sm:justify-between sm:gap-6">
      <div>
        <p className="text-[14px] font-semibold">How many guests?</p>
        <p className="mt-1 text-[12px] text-muted-foreground">
          Package estimates update as you change the count.
        </p>
      </div>
      <div className="mt-3 min-w-0 sm:mt-0 sm:w-[320px] sm:shrink-0">
        <QuantitySelector
          value={plan.guests}
          onChange={(guests) => update({ guests: Math.max(10, guests) })}
          min={10}
          step={25}
          suffix="Guests"
          compact
        />
        <div className="mt-2 grid grid-cols-5 gap-1.5">
          {[50, 100, 200, 300, 500].map((guests) => (
            <button
              type="button"
              key={guests}
              aria-pressed={plan.guests === guests}
              onClick={() => update({ guests })}
              className={cx(
                "min-h-11 rounded-xl border text-[12px] font-semibold",
                plan.guests === guests
                  ? "border-primary bg-primary text-white"
                  : "border-border bg-card text-foreground",
              )}
            >
              {guests}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
