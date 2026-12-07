"use client";
import { useRouter as useNextRouter } from "next/navigation";
import { useMemo } from "react";

/** Keep button-driven navigation covered by the same feedback as links. */
export function useRouter() {
  const router = useNextRouter();
  return useMemo(() => {
    const notify = (href: string) =>
      window.dispatchEvent(new CustomEvent("majlis:navigation-start", { detail: href }));
    return {
      ...router,
      push: (href: string, options?: Parameters<typeof router.push>[1]) => {
        notify(href);
        router.push(href, options);
      },
      replace: (href: string, options?: Parameters<typeof router.replace>[1]) => {
        notify(href);
        router.replace(href, options);
      },
    };
  }, [router]);
}
