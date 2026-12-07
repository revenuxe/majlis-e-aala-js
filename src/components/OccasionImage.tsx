import nikah320 from "@/assets/occasions/nikah-320.webp";
import nikah640 from "@/assets/occasions/nikah-640.webp";
import nikah1280 from "@/assets/occasions/nikah-1280.webp";
import walima320 from "@/assets/occasions/walima-320.webp";
import walima640 from "@/assets/occasions/walima-640.webp";
import walima1280 from "@/assets/occasions/walima-1280.webp";
import aqiqah320 from "@/assets/occasions/aqiqah-320.webp";
import aqiqah640 from "@/assets/occasions/aqiqah-640.webp";
import aqiqah1280 from "@/assets/occasions/aqiqah-1280.webp";
import corporate320 from "@/assets/occasions/corporate-320.webp";
import corporate640 from "@/assets/occasions/corporate-640.webp";
import corporate1280 from "@/assets/occasions/corporate-1280.webp";

const images = {
  nikah: {
    small: nikah320,
    card: nikah640,
    hero: nikah1280,
    alt: "Illustration of a Nikah ceremony with a couple and their family",
  },
  walima: {
    small: walima320,
    card: walima640,
    hero: walima1280,
    alt: "Illustration of a Walima reception with a couple greeting their guests",
  },
  aqiqah: {
    small: aqiqah320,
    card: aqiqah640,
    hero: aqiqah1280,
    alt: "Illustration of a family celebrating an Aqiqah with their newborn",
  },
  corporate: {
    small: corporate320,
    card: corporate640,
    hero: corporate1280,
    alt: "Illustration of colleagues gathering around an office catering buffet",
  },
};

type Props = { kind: keyof typeof images; variant?: "card" | "hero"; className?: string };

/** Pre-compressed WebPs: cards never request the larger hero asset. */
export function OccasionImage({ kind, variant = "card", className }: Props) {
  const image = images[kind];
  const hero = variant === "hero";
  return (
    <img
      src={hero ? image.hero.src : image.card.src}
      srcSet={
        hero
          ? image.card.src + " 640w, " + image.hero.src + " 1280w"
          : image.small.src + " 320w, " + image.card.src + " 640w"
      }
      sizes={
        hero
          ? "(max-width: 639px) calc(100vw - 32px), (max-width: 1279px) calc(100vw - 64px), 1216px"
          : "(max-width: 639px) calc((100vw - 52px) / 2), (max-width: 1023px) calc((100vw - 84px) / 2), 380px"
      }
      width={hero ? 1280 : 640}
      height={hero ? 960 : 480}
      alt={image.alt}
      loading={hero ? "eager" : "lazy"}
      fetchPriority={hero ? "high" : undefined}
      decoding="async"
      className={className}
    />
  );
}
