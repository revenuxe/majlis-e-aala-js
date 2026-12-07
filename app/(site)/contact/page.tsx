import { StructuredData } from "@/components/StructuredData";
import { cateringPageSchema } from "@/lib/business-schema";
import { publicPageMetadata } from "@/lib/seo";
import ContactPage from "@/routes/contact";
export const metadata = publicPageMetadata({
  title: "Contact",
  description: "Contact Majlis E Aala for premium Halal catering in Bengaluru.",
  path: "/contact",
});
export default function Page() {
  return (
    <>
      <StructuredData
        data={cateringPageSchema({
          title: "Contact Majlis E Aala",
          description:
            "Halal catering in Bengaluru. Contact our team at HBR Layout 5th Block to plan your event.",
          path: "/contact",
          type: "ContactPage",
        })}
      />
      <ContactPage />
    </>
  );
}
