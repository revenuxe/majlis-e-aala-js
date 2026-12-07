import Link from "next/link";
import { ArrowUpRight, Facebook, Instagram, Mail, MapPin, Phone } from "lucide-react";
import { BrandLogo } from "./Brand";
import { business, businessMapsUrl } from "@/lib/business";

const explore = [
  ["Catering packages", "/packages"],
  ["Catering in Bangalore", "/best-catering-services-in-bangalore"],
  ["Service areas", "/catering-areas"],
  ["Planning guides", "/blog"],
  ["About us", "/about"],
  ["Contact us", "/contact"],
] as const;
const occasions = [
  ["Nikah", "/nikah"],
  ["Walima", "/walima"],
  ["Aqiqah", "/aqiqah"],
  ["Corporate events", "/corporate-events"],
] as const;
const focus = "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold";

export function SiteFooter() {
  return (
    <footer className="mt-12 bg-primary text-primary-foreground sm:mt-20" aria-label="Site footer">
      <div className="mx-auto max-w-[1280px] px-5 pt-9 sm:px-8 sm:pt-12">
        <div className="flex flex-col gap-6 border-b border-white/15 pb-8 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <Link href="/" className={`inline-flex ${focus}`} aria-label="Majlis E Aala home">
              <span className="brightness-0 invert">
                <BrandLogo className="h-9 sm:h-10" />
              </span>
            </Link>
            <p className="mt-3 max-w-xs text-[14px] leading-relaxed text-white/65">
              Halal food. Thoughtful hosting.
              <br />
              Celebrations across Bengaluru.
            </p>
          </div>
          <a
            href="https://wa.me/919886285028"
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex min-h-12 w-full items-center justify-center gap-3 rounded-xl bg-white px-5 text-[14px] font-semibold text-primary transition-colors hover:bg-white/90 sm:w-auto ${focus}`}
          >
            <img src="/whatsapp.svg" width={20} height={20} alt="" />
            Discuss your event <ArrowUpRight size={17} aria-hidden="true" />
          </a>
        </div>

        <div className="grid gap-8 py-8 lg:grid-cols-[1fr_1fr] lg:gap-16 lg:py-10">
          <div className="grid grid-cols-2 gap-5 sm:gap-8">
            {[
              { title: "Explore", links: explore },
              { title: "Your occasion", links: occasions },
            ].map(({ title, links }) => (
              <nav key={title} aria-label={`Footer ${title}`}>
                <h2 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gold">
                  {title}
                </h2>
                <ul className="mt-3">
                  {links.map(([label, href]) => (
                    <li key={href}>
                      <Link
                        href={href}
                        className={`flex min-h-11 items-center py-2 text-[13px] leading-snug text-white/80 transition-colors hover:text-white sm:text-[14px] ${focus}`}
                      >
                        {label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>

          <section
            aria-labelledby="footer-location"
            className="rounded-[20px] border border-white/15 bg-white/[0.04] p-5 sm:p-6"
            data-nosnippet=""
          >
            <div className="flex items-center gap-2 text-gold">
              <MapPin size={16} aria-hidden="true" />
              <h2
                id="footer-location"
                className="text-[11px] font-semibold uppercase tracking-[0.16em]"
              >
                Based in Bengaluru
              </h2>
            </div>
            <address className="mt-4 text-[14px] not-italic leading-6 text-white/75">
              <span className="block font-semibold text-white">HBR Layout · 5th Block</span>
              <span className="mt-1 block">
                575, 8th Main Rd, HBR Layout 5th Block,
                <br className="hidden sm:block" /> HRBR Layout, Nagavara
              </span>
              <span className="block">
                {business.city}, {business.region} {business.postalCode}
              </span>
            </address>
            <a
              href={businessMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`mt-3 flex min-h-11 items-center gap-2 text-[13px] font-semibold text-gold ${focus}`}
            >
              Get directions <ArrowUpRight size={15} aria-hidden="true" />
            </a>
            <div className="mt-4 grid gap-1 border-t border-white/15 pt-4">
              <a
                href={`tel:${business.phone}`}
                className={`flex min-h-11 items-center gap-3 text-[14px] ${focus}`}
              >
                <Phone size={16} className="shrink-0 text-white/50" aria-hidden="true" />
                {business.phoneDisplay}
              </a>
              <a
                href={`mailto:${business.email}`}
                className={`flex min-h-11 min-w-0 items-center gap-3 text-[13px] text-white/75 ${focus}`}
              >
                <Mail size={16} className="shrink-0 text-white/50" aria-hidden="true" />
                <span className="break-all">{business.email}</span>
              </a>
            </div>
          </section>
        </div>

        <div className="flex flex-col gap-5 border-t border-white/15 py-6 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 sm:gap-8">
            <div className="flex gap-5 text-[12px] text-white/65">
              <Link href="/privacy" className={`inline-flex min-h-11 items-center ${focus}`}>
                Privacy policy
              </Link>
              <Link href="/terms" className={`inline-flex min-h-11 items-center ${focus}`}>
                Terms & conditions
              </Link>
            </div>
            <div className="flex gap-2">
              {[
                { url: business.socialProfiles[0], label: "Facebook", Icon: Facebook },
                { url: business.socialProfiles[1], label: "Instagram", Icon: Instagram },
              ].map(({ url, label, Icon }) => (
                <a
                  key={label}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Majlis E Aala on ${label} (opens in a new tab)`}
                  className={`grid h-11 w-11 place-items-center rounded-full border border-white/15 text-white/70 transition-colors hover:bg-white/10 hover:text-white ${focus}`}
                >
                  <Icon size={17} aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
          <p className="text-[11px] text-white/45">
            © {new Date().getFullYear()} {business.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
