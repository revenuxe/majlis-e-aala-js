import type { Metadata, Viewport } from "next";
import { Providers } from "./providers";
import { siteUrl } from "@/lib/site-url";
import { getPublicCatalog } from "@/lib/public-catalog";
import { GoogleAdsTag } from "@/components/GoogleAdsTag";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Halal Catering in Bangalore | Majlis E Aala",
    template: "%s | Majlis E Aala",
  },
  description: "Halal catering for weddings, Nikah, Walima, Aqiqah and events in Bengaluru.",
  icons: { icon: "/favicon.ico", shortcut: "/favicon.ico" },
  openGraph: { type: "website", siteName: "Majlis E Aala", locale: "en_IN" },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#FAF8F3", width: "device-width", initialScale: 1 };

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const initialCatalog = await getPublicCatalog().catch(() => null);
  return (
    <html lang="en-IN">
      <body>
        <GoogleAdsTag />
        <Providers initialCatalog={initialCatalog}>{children}</Providers>
      </body>
    </html>
  );
}
