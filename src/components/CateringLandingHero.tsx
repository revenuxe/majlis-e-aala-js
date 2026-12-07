import { HeroActions } from "./HeroActions";
import heroImage from "@/assets/hero-banquet-1280.webp";
import mobileHeroImage from "@/assets/hero-banquet-640.webp";
import { OccasionImage } from "./OccasionImage";
import { HalalBadge } from "./ui-kit";

export function CateringLandingHero({
  title,
  description,
  eyebrow = "Majlis E Aala Catering",
  image = heroImage.src,
  occasion,
  actionHref = "#choose-package",
  actionLabel = "Explore packages",
}: {
  title: string;
  description?: string;
  eyebrow?: string;
  image?: string;
  occasion?: "nikah" | "walima" | "aqiqah" | "corporate";
  actionHref?: string;
  actionLabel?: string;
}) {
  return (
    <section className="mx-auto max-w-[1280px] px-4 pt-3 sm:px-8 sm:pt-5">
      <div className="relative isolate overflow-hidden rounded-[24px] bg-primary text-white sm:rounded-[30px]">
        {occasion ? (
          <OccasionImage
            kind={occasion}
            variant="hero"
            className="absolute inset-0 h-full w-full object-cover"
          />
        ) : (
          <img
            src={image}
            srcSet={
              image === heroImage.src
                ? `${mobileHeroImage.src} 640w, ${heroImage.src} 1280w`
                : undefined
            }
            sizes="(max-width: 639px) calc(100vw - 32px), (max-width: 1279px) calc(100vw - 64px), 1216px"
            alt="A catering spread for a celebration"
            fetchPriority="high"
            decoding="async"
            width={1920}
            height={1280}
            className="absolute inset-0 h-full w-full object-cover"
          />
        )}
        <div className="absolute inset-0 bg-black/25" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/35 to-black/10" />
        <div className="absolute left-5 top-5 sm:left-9 sm:top-8">
          <HalalBadge />
        </div>
        <div className="relative flex min-h-[440px] flex-col justify-end p-5 pt-32 sm:min-h-[500px] sm:p-9 sm:pt-36 lg:min-h-[540px] lg:p-12 lg:pt-36">
          <p className="max-w-xl text-[10px] font-semibold uppercase tracking-[.16em] text-champagne sm:text-[12px]">
            {eyebrow}
          </p>
          <h1 className="mt-3 max-w-3xl font-display text-[clamp(27px,7vw,34px)] leading-[1.1] text-white sm:text-[50px] lg:text-[62px]">
            {title}
          </h1>
          <div className="mt-4 sm:mt-5">
            <HeroActions packageHref={actionHref} packageLabel={actionLabel} context={title} />
          </div>
        </div>
      </div>
      {description && (
        <p className="px-1 pb-2 pt-6 text-[14px] leading-relaxed text-muted-foreground sm:max-w-3xl sm:pt-8 sm:text-[16px]">
          {description}
        </p>
      )}
    </section>
  );
}
