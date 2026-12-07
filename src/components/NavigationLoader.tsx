"use client";

import { useEffect, useRef } from "react";
import { usePathname, useSearchParams } from "next/navigation";

export const navigationStartEvent = "majlis:navigation-start";

/** Non-blocking feedback; instant navigations finish before the loader appears. */
export function NavigationLoader() {
  const pathname = usePathname();
  const search = useSearchParams().toString();
  const indicator = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let reveal: ReturnType<typeof setTimeout> | undefined;
    let safety: ReturnType<typeof setTimeout> | undefined;
    const finish = () => {
      clearTimeout(reveal);
      clearTimeout(safety);
      if (indicator.current) indicator.current.hidden = true;
    };
    const begin = (href: string) => {
      const target = new URL(href, location.href);
      if (
        target.origin !== location.origin ||
        (target.pathname === location.pathname && target.search === location.search)
      )
        return;
      finish();
      reveal = setTimeout(() => {
        if (indicator.current) indicator.current.hidden = false;
      }, 140);
      safety = setTimeout(finish, 15000);
    };
    const click = (event: MouseEvent) => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)
        return;
      const anchor =
        event.target instanceof Element ? event.target.closest<HTMLAnchorElement>("a[href]") : null;
      if (
        !anchor ||
        anchor.hasAttribute("download") ||
        (anchor.target && anchor.target !== "_self") ||
        !/^https?:$/.test(anchor.protocol)
      )
        return;
      begin(anchor.href);
    };
    const programmatic = (event: Event) => begin((event as CustomEvent<string>).detail);
    document.addEventListener("click", click);
    window.addEventListener(navigationStartEvent, programmatic);
    window.addEventListener("pagehide", finish);
    finish();
    return () => {
      finish();
      document.removeEventListener("click", click);
      window.removeEventListener(navigationStartEvent, programmatic);
      window.removeEventListener("pagehide", finish);
    };
  }, [pathname, search]);
  return (
    <div
      ref={indicator}
      hidden
      className="navigation-feedback pointer-events-none fixed inset-0 z-[100]"
      data-navigation-loader
    >
      <div
        className="absolute inset-x-0 top-0 h-[3px] overflow-hidden bg-gold/15"
        aria-hidden="true"
      >
        <div className="navigation-progress h-full w-1/3 rounded-full bg-gold shadow-[0_0_12px_rgba(184,154,98,.5)]" />
      </div>
      <div
        role="status"
        aria-live="polite"
        className="absolute inset-x-0 top-24 mx-auto flex w-fit items-center gap-3 rounded-2xl border border-gold/35 bg-card px-4 py-3 text-primary shadow-[0_8px_30px_rgba(30,22,12,.15)]"
      >
        <span className="relative grid h-10 w-10 place-items-center">
          <span
            className="navigation-ring absolute inset-0 rounded-full border-2 border-gold/20 border-t-gold"
            aria-hidden="true"
          />
          <img src="/brand-mark-small.webp" alt="" width={27} height={27} decoding="async" />
        </span>
        <span>
          <span className="block text-[12px] font-semibold">One moment</span>
          <span className="block text-[11px] text-muted-foreground">Loading your next page…</span>
        </span>
      </div>
    </div>
  );
}
