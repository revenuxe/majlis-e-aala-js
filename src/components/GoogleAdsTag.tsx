import Script from "next/script";

/** The root layout keeps one Google Ads destination across client navigations. */
export function GoogleAdsTag() {
  return (
    <>
      <Script id="google-ads-init" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
          window.gtag('js', new Date());
          window.gtag('config', 'AW-18430311742');
        `}
      </Script>
      <Script
        id="google-ads-library"
        src="https://www.googletagmanager.com/gtag/js?id=AW-18430311742"
        strategy="afterInteractive"
      />
    </>
  );
}
