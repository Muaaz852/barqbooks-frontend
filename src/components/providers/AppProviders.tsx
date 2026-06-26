"use client";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useState } from "react";
import MantineProvider from "@/components/providers/MantineProvider";
import { FilterResetter } from "@/components/filter-resetter/filter-resetter";

export default function AppProviders({
  children,
}: {
  children: React.ReactNode;
}) {
  const [queryClient] = useState(() => new QueryClient());

  return (
    <QueryClientProvider client={queryClient}>
      <MantineProvider>
        <FilterResetter />
        {children}
      </MantineProvider>
    </QueryClientProvider>
  );
}
