"use client";

import { ArrowRight, Check, ChevronDown, Users } from "lucide-react";
import {
  inr,
  packageGuestFit,
  packageGuestRange,
  packageTotalFor,
  type CateringPackage,
} from "@/lib/data";
import { Button, cx } from "./ui-kit";

export function CateringPackageCard({
  pkg,
  guests,
  onChoose,
}: {
  pkg: CateringPackage;
  guests: number;
  onChoose: () => void;
}) {
  const highlights = pkg.sections.flatMap((section) => section.items).slice(0, 3);
  return (
    <article
      className={cx(
        "package-card flex h-full min-w-0 flex-col overflow-hidden rounded-[24px] border border-border bg-card shadow-card",
        pkg.signature && "package-card-featured",
      )}
    >
      <div className="relative overflow-hidden border-b border-white/10 bg-primary bg-[radial-gradient(ellipse_at_top_right,rgba(184,154,98,0.3),transparent_75%)] p-5 text-white sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-[11px] font-semibold uppercase tracking-[.14em] text-champagne">
            Catering package
          </span>
          {pkg.signature && (
            <span className="rounded-full bg-champagne px-3 py-1 text-[11px] font-semibold text-primary">
              Signature selection
            </span>
          )}
        </div>
        <h3 className="mt-3 font-display text-[29px] leading-tight sm:text-[32px]">{pkg.name}</h3>
        {pkg.tagline && (
          <p className="mt-2 text-[13px] leading-relaxed text-white/70">{pkg.tagline}</p>
        )}
        <p className="mt-4 flex items-center gap-2 text-[12px] font-medium text-white/85">
          <Users size={16} className="text-gold" />
          Listed package includes {packageGuestRange(pkg)}
        </p>
      </div>
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <p className="text-[12px] text-muted-foreground">
          Estimated for {guests.toLocaleString("en-IN")} guests
        </p>
        <p className="mt-1 font-display text-[36px] leading-tight">
          {inr(packageTotalFor(pkg, guests))}
        </p>
        <p className="mt-2 text-[12px] leading-relaxed text-muted-foreground">
          {packageGuestFit(pkg, guests) === "within"
            ? "Final menu, service and venue requirements are confirmed in your quote."
            : "Scaled to your guest count. Our team confirms quantities, inclusions and the final quote."}
        </p>
        <ul className="my-5 space-y-2.5">
          {(highlights.length ? highlights : ["Discuss menu details with our team"]).map(
            (item, index) => (
              <li
                key={`${item}-${index}`}
                className="flex items-start gap-2 text-[14px] leading-relaxed"
              >
                <Check size={16} className="mt-1 shrink-0 text-halal" />
                <span>{item}</span>
              </li>
            ),
          )}
        </ul>
        {pkg.sections.length > 0 && (
          <details className="mb-5 rounded-xl border border-border">
            <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 px-4 text-[13px] font-semibold">
              Explore the full menu <ChevronDown size={16} className="shrink-0 text-gold" />
            </summary>
            <div className="space-y-4 border-t border-border bg-surface/50 p-4">
              {pkg.sections.map((section, index) => (
                <div key={`${section.title}-${index}`}>
                  <h4 className="text-[13px] font-semibold">{section.title}</h4>
                  <p className="mt-1 text-[13px] leading-relaxed text-muted-foreground">
                    {section.items.join(", ") || "Confirm details with our team."}
                  </p>
                </div>
              ))}
              {!!pkg.includedServices?.length && (
                <div>
                  <h4 className="text-[13px] font-semibold">Included services</h4>
                  <p className="mt-1 text-[13px] leading-relaxed text-muted-foreground">
                    {pkg.includedServices.join(", ")}
                  </p>
                </div>
              )}
              {!!pkg.excludedServices?.length && (
                <div>
                  <h4 className="text-[13px] font-semibold">Not included</h4>
                  <p className="mt-1 text-[13px] leading-relaxed text-muted-foreground">
                    {pkg.excludedServices.join(", ")}
                  </p>
                </div>
              )}
            </div>
          </details>
        )}
        <Button full onClick={onChoose} className="mt-auto">
          Book this package <ArrowRight size={16} />
        </Button>
      </div>
    </article>
  );
}
