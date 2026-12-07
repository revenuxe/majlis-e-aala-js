import { StructuredData } from "./StructuredData";
import { cateringPageSchema } from "@/lib/business-schema";
import { cateringGuides, type CateringOccasion } from "@/lib/catering-content";

export function CateringServiceSchema({ kind }: { kind: CateringOccasion }) {
  const guide = cateringGuides[kind];
  const title = `${guide.name} Catering in Bangalore`;
  return (
    <StructuredData
      data={cateringPageSchema({
        title,
        description: guide.intro,
        path: guide.path,
        service: title,
        breadcrumbs: [
          { name: "Home", path: "/" },
          { name: `${guide.name} Catering`, path: guide.path },
        ],
      })}
    />
  );
}
