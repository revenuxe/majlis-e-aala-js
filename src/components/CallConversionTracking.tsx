"use client";

import { useEffect } from "react";
import { business } from "@/lib/business";
import { reportCallConversion } from "@/lib/google-ads";

/** Delegation includes current and future business call links, including SSR pages. */
export function CallConversionTracking() {
  useEffect(() => {
    const click = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      )
        return;
      const anchor =
        event.target instanceof Element
          ? event.target.closest<HTMLAnchorElement>('a[href^="tel:"]')
          : null;
      if (
        !anchor ||
        anchor.hasAttribute("download") ||
        (anchor.target && anchor.target !== "_self")
      )
        return;
      const href = anchor.getAttribute("href")!;
      if (href.slice(4).replace(/\D/g, "") !== business.phone.replace(/\D/g, "")) return;
      event.preventDefault();
      reportCallConversion(() => window.location.assign(href));
    };
    document.addEventListener("click", click);
    return () => document.removeEventListener("click", click);
  }, []);
  return null;
}
