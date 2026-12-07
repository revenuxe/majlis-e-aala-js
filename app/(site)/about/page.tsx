import { StructuredData } from "@/components/StructuredData";
import { cateringPageSchema } from "@/lib/business-schema";
import { publicPageMetadata } from "@/lib/seo";
import AboutPage from "@/routes/about";
export const metadata = publicPageMetadata({
  title: "About & Our Halal Commitment",
  description: "Read about Majlis E Aala's sourcing, kitchen standards and Halal commitment.",
  path: "/about",
});
export default function Page() {
  return (
    <>
      <StructuredData
        data={cateringPageSchema({
          title: "About Majlis E Aala",
          description:
            "Halal catering in Bengaluru. Contact our team at HBR Layout 5th Block to plan your event.",
          path: "/about",
          type: "AboutPage",
        })}
      />
      <AboutPage />
    </>
  );
}
