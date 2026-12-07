import { CateringAreasPage } from "@/components/LocalCateringPages";
import { StructuredData } from "@/components/StructuredData";
import { publicPageMetadata } from "@/lib/seo";
import { cateringPageSchema } from "@/lib/business-schema";
import { areaPath, cateringAreas } from "@/lib/catering-areas";
import { siteUrl } from "@/lib/site-url";

const title = "Catering Service Areas in Bangalore";
const description =
  "Explore catering area guides for HBR Layout, Nagavara, Hebbal, Frazer Town, Whitefield and more. Review menus and plan your Bengaluru venue with Majlis E Aala.";
const path = "/catering-areas";
export const metadata = publicPageMetadata({ title, description, path });

export default function Page() {
  const schema = cateringPageSchema({
    title,
    description,
    path,
    type: "CollectionPage",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Catering Areas", path },
    ],
  });
  const listId = `${siteUrl}${path}#areas`;
  schema["@graph"].push({
    "@type": "ItemList",
    "@id": listId,
    name: "Bengaluru catering service areas",
    itemListElement: cateringAreas.map((area, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: `Catering in ${area.name}`,
      url: `${siteUrl}${areaPath(area)}`,
    })),
  });
  schema["@graph"][2]!["mainEntity"] = { "@id": listId };
  return (
    <>
      <StructuredData data={schema} />
      <CateringAreasPage />
    </>
  );
}
