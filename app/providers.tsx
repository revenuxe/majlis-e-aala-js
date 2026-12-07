"use client";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Suspense, useState, type ReactNode } from "react";
import { PlanProvider } from "@/lib/plan-store";
import { NavigationLoader } from "@/components/NavigationLoader";
import { CallConversionTracking } from "@/components/CallConversionTracking";
import { Toaster } from "@/components/ui/sonner";
import type { PublicCatalog } from "@/lib/public-catalog";

export function Providers({
  children,
  initialCatalog,
}: {
  children: ReactNode;
  initialCatalog: PublicCatalog | null;
}) {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            staleTime: 60_000,
            gcTime: 5 * 60_000,
            refetchOnWindowFocus: false,
            retry: 1,
          },
        },
      }),
  );
  return (
    <QueryClientProvider client={queryClient}>
      <PlanProvider initialCatalog={initialCatalog}>{children}</PlanProvider>
      <Suspense fallback={null}>
        <NavigationLoader />
      </Suspense>
      <Toaster />
      <CallConversionTracking />
    </QueryClientProvider>
  );
}
