import { notFound } from "next/navigation";
import { CateringAreaPage } from "@/components/LocalCateringPages";
import { StructuredData } from "@/components/StructuredData";
import { publicPageMetadata } from "@/lib/seo";
import { cateringPageSchema } from "@/lib/business-schema";
import { areaFAQs, areaPath, cateringAreas, findCateringArea } from "@/lib/catering-areas";

export const dynamicParams = false;
export const revalidate = 60;
type Props = { params: Promise<{ area: string }> };
export function generateStaticParams() {
  return cateringAreas.map((area) => ({ area: area.slug }));
}

async function content(params: Props["params"]) {
  const { area: slug } = await params;
  const area = findCateringArea(slug);
  if (!area) notFound();
  return {
    area,
    title: `Catering Services in ${area.name}, Bangalore`,
    description: `Halal catering in ${area.name}, Bangalore for weddings and events. Review menus, guest-based package estimates and venue guidance with Majlis E Aala.`,
  };
}

export async function generateMetadata({ params }: Props) {
  const { area, title, description } = await content(params);
  return publicPageMetadata({ title, description, path: areaPath(area) });
}

export default async function Page({ params }: Props) {
  const { area, title, description } = await content(params);
  return (
    <>
      <StructuredData
        data={cateringPageSchema({
          title,
          description,
          path: areaPath(area),
          service: `Catering services in ${area.name}`,
          area: `${area.name}, Bengaluru`,
          faqs: areaFAQs(area),
          breadcrumbs: [
            { name: "Home", path: "/" },
            { name: "Catering Areas", path: "/catering-areas" },
            { name: area.name, path: areaPath(area) },
          ],
        })}
      />
      <CateringAreaPage area={area} />
    </>
  );
}
