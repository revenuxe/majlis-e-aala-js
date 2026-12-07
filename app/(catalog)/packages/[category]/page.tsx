import type { Metadata } from "next";
import { Suspense } from "react";
import PackagesPage from "@/routes/packages";
import { notFound } from "next/navigation";
import { getPublicCatalog } from "@/lib/public-catalog";
import { occasionSlug } from "@/lib/occasion-url";
import { siteUrl } from "@/lib/site-url";

export const dynamic = "force-dynamic";
type Props = { params: Promise<{ category: string }> };

async function categoryContent(params: Props["params"]) {
  const { category } = await params;
  const catalog = await getPublicCatalog();
  const occasion = catalog.occasions.find((item) => occasionSlug(item) === category);
  if (!occasion) notFound();
  return { occasion, path: `/packages/${category}` };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { occasion, path } = await categoryContent(params);
  const title = `${occasion.name} Catering Packages in Bangalore`;
  const description = `Explore ${occasion.name} catering packages from Majlis E Aala in Bangalore. Preview menus, included services and package prices, then select your date and guest count to request a quote.`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: `${title} | Majlis E Aala`,
      description,
      url: path,
      images: [{ url: "/brand-logo.webp", alt: "Majlis E Aala Catering" }],
    },
    twitter: { card: "summary_large_image", title, description, images: ["/brand-logo.webp"] },
  };
}

export default async function EventPackagesPage({ params }: Props) {
  const { occasion, path } = await categoryContent(params);
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
      { "@type": "ListItem", position: 2, name: "Catering Packages", item: `${siteUrl}/packages` },
      {
        "@type": "ListItem",
        position: 3,
        name: `${occasion.name} Packages`,
        item: `${siteUrl}${path}`,
      },
    ],
  };
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }}
      />
      <Suspense>
        <PackagesPage />
      </Suspense>
    </>
  );
}
