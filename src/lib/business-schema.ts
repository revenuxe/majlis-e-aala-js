import { business, businessMapsUrl } from "./business";
import { siteUrl } from "./site-url";
import { cateringAreas } from "./catering-areas";

export function cateringBusinessSchema() {
  return {
    "@type": "FoodEstablishment",
    "@id": `${siteUrl}/#business`,
    name: business.name,
    alternateName: "Majlise Aala",
    url: `${siteUrl}/`,
    image: `${siteUrl}/brand-logo.webp`,
    logo: `${siteUrl}/brand-logo.webp`,
    description:
      "Halal catering packages for Nikah, Walima, Aqiqah, weddings and corporate events in Bengaluru.",
    telephone: business.phone,
    email: business.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: business.streetAddress,
      addressLocality: business.city,
      addressRegion: business.region,
      postalCode: business.postalCode,
      addressCountry: business.country,
    },
    hasMap: businessMapsUrl,
    hasMenu: `${siteUrl}/packages`,
    servesCuisine: ["Indian", "Mughlai"],
    areaServed: [
      { "@type": "City", name: "Bengaluru" },
      ...cateringAreas.map((area) => ({ "@type": "Place", name: `${area.name}, Bengaluru` })),
    ],
    sameAs: business.socialProfiles,
  };
}

type PageSchemaOptions = {
  title: string;
  description: string;
  path: string;
  type?: "WebPage" | "ContactPage" | "AboutPage" | "CollectionPage";
  area?: string;
  service?: string;
  breadcrumbs?: { name: string; path: string }[];
  faqs?: readonly (readonly [string, string])[];
};

export function cateringPageSchema({
  title,
  description,
  path,
  type = "WebPage",
  area = "Bengaluru",
  service,
  breadcrumbs = [],
  faqs,
}: PageSchemaOptions) {
  const url = `${siteUrl}${path}`;
  const pageId = `${url}#webpage`;
  const graph: Record<string, unknown>[] = [
    cateringBusinessSchema(),
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      name: business.name,
      url: siteUrl,
      publisher: { "@id": `${siteUrl}/#business` },
      inLanguage: "en-IN",
    },
    {
      "@type": type,
      "@id": pageId,
      url,
      name: title,
      description,
      isPartOf: { "@id": `${siteUrl}/#website` },
      about: { "@id": `${siteUrl}/#business` },
      inLanguage: "en-IN",
      ...(service ? { mainEntity: { "@id": `${url}#service` } } : {}),
    },
  ];
  if (service)
    graph.push({
      "@type": "Service",
      "@id": `${url}#service`,
      name: service,
      serviceType: "Catering",
      description,
      url,
      provider: { "@id": `${siteUrl}/#business` },
      areaServed: { "@type": "Place", name: area },
      mainEntityOfPage: { "@id": pageId },
    });
  if (breadcrumbs.length)
    graph.push({
      "@type": "BreadcrumbList",
      "@id": `${url}#breadcrumbs`,
      itemListElement: breadcrumbs.map((item, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: item.name,
        item: `${siteUrl}${item.path}`,
      })),
    });
  if (faqs?.length)
    graph.push({
      "@type": "FAQPage",
      "@id": `${url}#faq`,
      isPartOf: { "@id": pageId },
      mainEntity: faqs.map(([question, answer]) => ({
        "@type": "Question",
        name: question,
        acceptedAnswer: { "@type": "Answer", text: answer },
      })),
    });
  return { "@context": "https://schema.org", "@graph": graph };
}
