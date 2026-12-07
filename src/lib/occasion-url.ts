import type { Occasion } from "./data";

export function occasionSlug(occasion: Occasion) {
  return (
    occasion.slug ||
    occasion.name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "")
  );
}

export function occasionPackagesUrl(occasion: Occasion) {
  return `/packages/${occasionSlug(occasion)}`;
}
