type GoogleTag = (...args: unknown[]) => void;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: GoogleTag;
  }
}

const reportedLeads = new Set<string>();

function googleTag(): GoogleTag {
  window.dataLayer = window.dataLayer || [];
  window.gtag =
    window.gtag ||
    function () {
      // Google's queue uses Arguments objects, as in the installed base snippet.
      // eslint-disable-next-line prefer-rest-params
      window.dataLayer!.push(arguments);
    };
  return window.gtag;
}

/** A call-link click, not proof that a phone call connected. */
export function reportCallConversion(onComplete: () => void): void {
  let finished = false;
  const finish = () => {
    if (finished) return;
    finished = true;
    clearTimeout(timeout);
    onComplete();
  };
  const timeout = setTimeout(finish, 800);
  try {
    googleTag()("event", "conversion", {
      send_to: "AW-18430311742/NKv2CPXzmMcdEL76oNRE",
      value: 1.0,
      currency: "INR",
      event_callback: finish,
      event_timeout: 800,
    });
  } catch {
    finish();
  }
}

/** Call only after submit_booking returns a server-generated booking reference. */
export function reportLeadConversion(reference: string): boolean {
  if (typeof window === "undefined" || !reference.trim() || reportedLeads.has(reference)) {
    return false;
  }
  try {
    googleTag()("event", "conversion", {
      send_to: "AW-18430311742/nmQeCPLzmMcdEL76oNRE",
      value: 1.0,
      currency: "INR",
      transaction_id: reference,
    });
    reportedLeads.add(reference);
    return true;
  } catch {
    // Analytics must never prevent a successful booking or its confirmation redirect.
    return false;
  }
}
