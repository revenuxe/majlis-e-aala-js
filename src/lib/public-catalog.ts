import "server-only";
import { createClient } from "@supabase/supabase-js";
import { unstable_cache } from "next/cache";
import { cache } from "react";
import type { Database } from "@/integrations/supabase/types";
import type { CateringPackage, Occasion } from "./data";

export type PublicCatalog = { packages: CateringPackage[]; occasions: Occasion[] };

// Only anonymous, public catalogue data is cached. Never share customer sessions.
export const getPublicCatalog = cache(
  unstable_cache(
    async (): Promise<PublicCatalog> => {
      const url = process.env["NEXT_PUBLIC_SUPABASE_URL"] || process.env["SUPABASE_URL"];
      const key =
        process.env["NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY"] ||
        process.env["SUPABASE_PUBLISHABLE_KEY"];
      if (!url || !key) throw new Error("Public Supabase configuration is required.");
      const client = createClient<Database>(url, key, {
        auth: { persistSession: false, autoRefreshToken: false },
      });
      const [packages, occasions, assignments, sections, items] = await Promise.all([
        client
          .from("packages")
          .select("*")
          .eq("is_active", true)
          .order("price_per_mann")
          .order("name"),
        client
          .from("event_categories")
          .select("id,name,slug,image_url")
          .eq("is_active", true)
          .order("sort_order"),
        client.from("package_event_categories").select("package_id,event_category_id"),
        client.from("package_sections").select("id,package_id,title").order("sort_order"),
        client.from("package_section_items").select("section_id,label").order("sort_order"),
      ]);
      if (packages.error || occasions.error || assignments.error || sections.error || items.error) {
        throw new Error("Unable to load the public catering catalogue.");
      }
      return {
        occasions: occasions.data.map((row) => ({
          id: row.id,
          name: row.name,
          slug: row.slug,
          image: row.image_url || "",
        })),
        packages: packages.data.map((row) => ({
          id: row.id,
          name: row.name,
          tagline: row.tagline,
          pricePerMann: row.price_per_mann,
          guestsPerMann: row.guests_per_mann,
          guestCountFrom: row.guest_count_from ?? row.guests_per_mann,
          guestCountTo: row.guest_count_to ?? row.guests_per_mann,
          eventCategoryId: row.event_category_id,
          eventCategoryIds: assignments.data
            .filter((item) => item.package_id === row.id)
            .map((item) => item.event_category_id),
          foodPreference:
            row.food_preference === "veg" || row.food_preference === "nonveg"
              ? row.food_preference
              : "mixed",
          includedServices: row.included_services,
          excludedServices: row.excluded_services,
          serviceOptions: row.service_options,
          signature: row.signature,
          sections: sections.data
            .filter((item) => item.package_id === row.id)
            .map((section) => ({
              title: section.title,
              items: items.data
                .filter((item) => item.section_id === section.id)
                .map((item) => item.label),
            })),
        })),
      };
    },
    ["public-catering-catalog-v1"],
    { revalidate: 60 },
  ),
);
