# Google Ads tracking

The root layout installs `GoogleAdsTag` once for destination `AW-18430311742`.
It initializes `dataLayer` and queues `js` and `config` before asynchronously
loading `https://www.googletagmanager.com/gtag/js?id=AW-18430311742` after hydration.
Next.js preserves the root layout and deduplicates these script IDs on navigation.
Do not install another copy in individual pages or a GTM container.

## Submit lead form (1)

`reportLeadConversion` sends the supplied conversion action:

- Destination: `AW-18430311742/nmQeCPLzmMcdEL76oNRE`
- Value: `1.0` (the supplied lead value, not the package estimate)
- Currency: `INR`
- Transaction ID: the unique reference returned by the booking RPC

`src/routes/plan.tsx` calls it only after `submit_booking` succeeds and returns a
reference. Opening the form, validation failures, rejected submissions, phone or
WhatsApp clicks, and revisiting the confirmation page do not fire this event.
An in-memory guard suppresses repeated reporting of the same reference; Google
also uses the transaction ID to deduplicate. No customer contact or venue data
is attached to the event.

The supplied click-snippet redirect is adapted for Next.js: the conversion is
queued before the existing client-side confirmation navigation. The root tag
stays mounted during navigation, so there is no full document unload and no
need to wait for a Google callback. Slow or blocked tracking cannot delay the
booking confirmation. Events remain queued if the Google library is still loading.

## Click to call (1)

`CallConversionTracking` observes business `tel:` links across all pages and sends
`AW-18430311742/NKv2CPXzmMcdEL76oNRE`, value `1.0`, currency `INR`.
It covers footer, contact, location cards, area pages, blog and profile links,
including clicks on nested icons and keyboard activation. Cancelled clicks,
modified clicks, and other phone numbers are ignored. WhatsApp links do not
trigger this action.

The Google callback opens the original phone link once. An independent 800 ms
fallback opens it if Google is slow or blocked; a callback arriving later cannot
open it twice. The underlying HTML remains a normal telephone link without JS.
This measures call-link clicks, not whether a call connected or its duration.
Do not reuse either label for unrelated actions.

## Verify after deployment

Use Google Tag Assistant to connect the published domain and confirm the
Google Ads destination. For a successful test submission, inspect the conversion
label, INR value, and unique transaction ID. Check that errors and confirmation
page refreshes do not emit conversion events. Automated local tests mock Google;
they do not send fabricated leads or demonstrate receipt by Google Ads.

References:
- https://support.google.com/google-ads/answer/17231523
- https://support.google.com/google-ads/answer/7548399
- https://support.google.com/google-ads/answer/6386790
