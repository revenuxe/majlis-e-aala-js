import { CateringCityPage } from "@/components/LocalCateringPages";
import { StructuredData } from "@/components/StructuredData";
import { publicPageMetadata } from "@/lib/seo";
import { cateringPageSchema } from "@/lib/business-schema";
import { cityCateringFAQs } from "@/lib/catering-city-content";

const title = "Best Catering Services in Bangalore";
const description =
  "Compare Halal catering menus, guest-based package estimates and venue planning for Bangalore weddings, Nikah, Walima, Aqiqah and corporate events with Majlis E Aala.";
const path = "/best-catering-services-in-bangalore";
export const metadata = publicPageMetadata({ title, description, path });

export default function Page() {
  return (
    <>
      <StructuredData
        data={cateringPageSchema({
          title,
          description,
          path,
          service: "Event catering services in Bangalore",
          faqs: cityCateringFAQs,
          breadcrumbs: [
            { name: "Home", path: "/" },
            { name: "Catering Services in Bangalore", path },
          ],
        })}
      />
      <CateringCityPage />
    </>
  );
}
