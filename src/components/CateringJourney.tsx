import type { ReactNode } from "react";

export function CateringJourneyNav() {
  return (
    <nav aria-label="Plan your catering" className="mx-auto max-w-[1280px] px-5 pt-5 sm:px-8">
      <div className="grid grid-cols-4 gap-1 rounded-[16px] border border-border bg-card p-1.5 shadow-sm">
        {[
          ["your-event", "Event"],
          ["choose-package", "Packages"],
          ["venue-and-quote", "Venue"],
          ["booking", "Booking"],
        ].map(([id, label], index) => (
          <a
            key={id}
            href={`#${id}`}
            className="flex min-h-11 min-w-0 items-center justify-center gap-2 rounded-xl px-1 text-[12px] font-semibold transition-colors hover:bg-surface focus-visible:outline-2 focus-visible:outline-gold sm:text-[14px]"
          >
            <span className="hidden h-6 w-6 items-center justify-center rounded-full bg-surface text-[10px] text-muted-foreground sm:inline-flex">
              {index + 1}
            </span>
            {label}
          </a>
        ))}
      </div>
    </nav>
  );
}

export function JourneyHeading({
  step,
  label,
  title,
  children,
}: {
  step: number;
  label: string;
  title: string;
  children?: ReactNode;
}) {
  return (
    <div className="max-w-3xl">
      <p className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[.14em] text-muted-foreground">
        <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-[11px] text-champagne">
          0{step}
        </span>
        {label}
      </p>
      <h2 className="mt-4 font-display text-[30px] leading-tight sm:text-[38px]">{title}</h2>
      {children && (
        <div className="mt-3 space-y-3 text-[14px] leading-relaxed text-muted-foreground sm:text-[15px]">
          {children}
        </div>
      )}
    </div>
  );
}
