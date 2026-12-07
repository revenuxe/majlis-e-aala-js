# Google Ads tracking

The root layout installs `GoogleAdsTag` once for destination `AW-18430311742`.
It initializes `dataLayer` and queues `js` and `config` before asynchronously
loading `https://www.googletagmanager.com/gtag/js?id=AW-18430311742` after hydration.
Next.js preserves the root layout and deduplicates these script IDs on navigation.
Do not install another copy in individual pages or a GTM container.

The supplied `gtm.js?id=AW-…` URL was corrected to the supported Google tag URL.
No booking, WhatsApp, phone, or page-view conversion events are fabricated.
The base tag is not evidence of a completed conversion setup.

## Complete conversion tracking

Obtain the event snippet for each intended conversion action from Google Ads.
Its destination includes both the account and action label:
`AW-18430311742/CONVERSION_LABEL`.

Confirm whether the action is a successfully submitted booking request, a
WhatsApp click, or a phone click. These have different meanings and should use
separate conversion actions. A booking conversion must follow confirmed server
success, use the booking reference as its transaction ID, and not fire on a
page visit, button press, failed submission, or confirmation-page refresh.
Do not send customer contact information or free-text booking details.

## Verify after deployment

Use Google Tag Assistant to connect the published domain and confirm the
destination ID. In DevTools, confirm one `gtag/js` script loads across internal
navigation. Check the conversion action in Google Ads only after its event
snippet is configured; this base-tag installation alone cannot validate it.
Browser privacy settings, content blockers, and network restrictions can prevent
Google requests without affecting the booking flow.

References:
- https://support.google.com/google-ads/answer/17231523
- https://support.google.com/google-ads/answer/7548399
