"use client";

import Link from "next/link";
import { ArrowRight, ArrowUpRight, MapPin, Plus, Search } from "lucide-react";
import { useState } from "react";
import { areaPath, cateringAreas, type CateringArea } from "@/lib/catering-areas";

export function CateringAreaDirectory({
  areas = cateringAreas,
  title = "Catering across Bengaluru",
  showOtherArea = false,
}: {
  areas?: readonly CateringArea[];
  title?: string;
  showOtherArea?: boolean;
}) {
  const [query, setQuery] = useState("");
  const visible = areas.filter((area) =>
    area.name.toLowerCase().includes(query.trim().toLowerCase()),
  );
  return (
    <section className="mx-auto max-w-[1280px] px-5 py-8 sm:px-8 sm:py-12">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow">Find your event area</p>
          <h2 className="mt-2 font-display text-[30px] leading-tight sm:text-[38px]">{title}</h2>
          <p className="mt-3 max-w-xl text-[14px] leading-relaxed text-muted-foreground">
            Explore local planning guidance, package menus and the details to share for your venue.
          </p>
        </div>
        <Link
          href="/catering-areas"
          className="inline-flex min-h-11 items-center gap-2 text-[13px] font-semibold"
        >
          All service areas <ArrowRight size={16} />
        </Link>
      </div>
      <label className="mt-5 flex h-12 max-w-md items-center gap-3 rounded-xl border border-border bg-card px-4">
        <Search size={17} className="shrink-0 text-gold" />
        <input
          aria-label="Search catering service areas"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search your area"
          className="min-w-0 flex-1 bg-transparent text-[16px] outline-none placeholder:text-[13px]"
        />
      </label>
      <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-5">
        {visible.map((area) => (
          <Link
            key={area.slug}
            href={areaPath(area)}
            className="group flex min-h-14 min-w-0 items-center gap-2 rounded-[15px] border border-border bg-card px-3 py-3 shadow-sm transition-colors hover:border-gold hover:bg-champagne/25 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
          >
            <MapPin size={15} className="shrink-0 text-gold" />
            <span className="min-w-0 flex-1 text-[12px] font-semibold sm:text-[13px]">
              {area.name}
            </span>
            <ArrowUpRight size={14} className="shrink-0 text-muted-foreground" />
          </Link>
        ))}
        {showOtherArea && (
          <Link
            href="/contact"
            className="group col-span-2 flex min-h-14 min-w-0 items-center gap-2 rounded-[15px] border border-gold/50 bg-champagne/30 px-3 py-3 shadow-sm transition-colors hover:border-gold hover:bg-champagne/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold sm:col-span-3 lg:col-span-5"
          >
            <Plus size={15} className="shrink-0 text-gold" />
            <span className="min-w-0 flex-1 text-[12px] font-semibold sm:text-[13px]">
              Other area
            </span>
            <ArrowUpRight size={14} className="shrink-0 text-muted-foreground" />
          </Link>
        )}
      </div>
      {!visible.length && (
        <p role="status" className="mt-4 text-[14px] text-muted-foreground">
          No matching area?{" "}
          <Link href="/contact" className="font-semibold underline">
            Ask our catering team about your venue.
          </Link>
        </p>
      )}
      <Link
        href="/best-catering-services-in-bangalore"
        className="mt-5 flex items-center justify-between gap-4 rounded-[18px] bg-primary px-4 py-4 text-white sm:px-5"
      >
        <span>
          <span className="block text-[14px] font-semibold">Choosing catering for your event?</span>
          <span className="mt-1 block text-[12px] text-white/70">
            Compare menus, service inclusions and what goes into a Bangalore catering quote.
          </span>
        </span>
        <ArrowUpRight size={20} className="shrink-0 text-champagne" />
      </Link>
    </section>
  );
}
