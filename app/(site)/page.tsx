import type { Metadata } from "next";
import Home from "@/routes/index";
import { cateringPageSchema } from "@/lib/business-schema";
import { StructuredData } from "@/components/StructuredData";

export const metadata: Metadata = {
  title: { absolute: "Halal Catering in Bangalore | Majlis E Aala" },
  description:
    "Halal catering in Bangalore for weddings, Nikah, Walima and Aqiqah. Enjoy authentic flavours and custom menus with Majlis E Aala.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: "Majlis E Aala Catering",
    title: "Halal Catering in Bangalore | Majlis E Aala",
    description: "Wedding, Nikah, Walima and Aqiqah catering in Bengaluru.",
    url: "/",
    images: [{ url: "/brand-logo.webp", alt: "Majlis E Aala Catering" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Halal Catering in Bangalore | Majlis E Aala",
    description: "Wedding, Nikah, Walima and Aqiqah catering in Bengaluru.",
    images: ["/brand-logo.webp"],
  },
  keywords: [
    "Muslim food caterers in Bangalore",
    "Halal catering Bangalore",
    "Nikah catering Bangalore",
    "Walima catering Bangalore",
    "Aqiqah catering Bangalore",
  ],
};

export default function Page() {
  return (
    <>
      <StructuredData
        data={cateringPageSchema({
          title: "Halal Catering in Bangalore",
          description:
            "Halal catering for weddings, Nikah, Walima, Aqiqah and corporate events in Bengaluru.",
          path: "/",
          service: "Halal catering in Bangalore",
        })}
      />
      <Home />
    </>
  );
}
