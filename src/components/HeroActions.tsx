import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { business } from "@/lib/business";

export function HeroActions({
  packageHref = "/packages",
  packageLabel = "Explore packages",
  context,
  className = "",
}: {
  packageHref?: string;
  packageLabel?: string;
  context?: string;
  className?: string;
}) {
  const message = context
    ? `Assalamu Alaikum! I would like to discuss ${context}. Event date: , Guests: , Venue: .`
    : "Assalamu Alaikum! I would like to discuss catering for my event. Event date: , Guests: , Venue: .";
  const button =
    "inline-flex min-h-12 min-w-0 items-center justify-center gap-1.5 rounded-[12px] px-2 text-[12px] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:min-h-14 sm:gap-2 sm:px-5 sm:text-[15px]";
  return (
    <div
      className={`grid w-full max-w-xl grid-cols-[1.25fr_1fr] gap-2 sm:gap-3 ${className}`}
      aria-label="Catering enquiries"
    >
      <Link href={packageHref} className={`${button} bg-white text-primary hover:bg-champagne`}>
        <span>{packageLabel}</span>
        <ArrowRight size={16} className="hidden shrink-0 min-[375px]:block" aria-hidden="true" />
      </Link>
      <a
        href={`https://wa.me/${business.phone.replace("+", "")}?text=${encodeURIComponent(message)}`}
        target="_blank"
        rel="noopener noreferrer"
        className={`${button} border border-white/60 bg-black/35 text-white hover:bg-white/15`}
      >
        <img
          src="/whatsapp.svg"
          width={18}
          height={18}
          alt=""
          className="shrink-0 brightness-0 invert"
        />
        WhatsApp
      </a>
    </div>
  );
}
