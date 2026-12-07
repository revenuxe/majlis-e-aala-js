import Link from "next/link";
import { ArrowUpRight, MapPin, Phone } from "lucide-react";
import { business, businessMapsUrl } from "@/lib/business";

export function BusinessLocation() {
  return (
    <section
      className="mx-auto max-w-[1280px] px-5 py-8 sm:px-8 sm:py-12"
      aria-labelledby="business-location"
    >
      <div className="grid overflow-hidden rounded-[24px] border border-border bg-card shadow-card md:grid-cols-[1.1fr_.9fr]">
        <div className="p-5 sm:p-8">
          <p className="eyebrow">Our Bengaluru address</p>
          <h2
            id="business-location"
            className="mt-3 font-display text-[30px] leading-tight sm:text-[36px]"
          >
            Based in HBR Layout.
            <br />
            Planning gatherings across Bengaluru.
          </h2>
          <address className="mt-4 max-w-lg text-[14px] not-italic leading-relaxed text-muted-foreground">
            {business.address}
          </address>
          <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a
              href={businessMapsUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-primary px-4 text-[14px] font-semibold text-white sm:w-auto"
            >
              <MapPin size={17} />
              Get directions <ArrowUpRight size={15} />
            </a>
            <a
              href={`tel:${business.phone}`}
              className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl border border-border px-4 text-[14px] font-semibold sm:w-auto"
            >
              <Phone size={16} />
              Call the team
            </a>
          </div>
        </div>
        <div className="flex flex-col justify-center border-t border-border bg-surface/60 p-5 sm:p-8 md:border-l md:border-t-0">
          <p className="text-[16px] font-semibold">Tell us where the event will be.</p>
          <p className="mt-3 text-[14px] leading-relaxed text-muted-foreground">
            Share your venue area, pincode, date and guest count. We review availability, access and
            service needs before confirming the catering arrangements.
          </p>
          <Link
            href="/catering-areas"
            className="mt-4 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl border border-border bg-card px-4 text-[14px] font-semibold sm:w-fit"
          >
            Explore service areas <ArrowUpRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
