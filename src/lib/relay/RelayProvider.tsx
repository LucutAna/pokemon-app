"use client";

import { useMemo, type ReactNode } from "react";
import { RelayEnvironmentProvider } from "react-relay";
import { createRelayEnvironment } from "@/lib/relay/environment";

type RelayProviderProps = {
  children: ReactNode;
};

export default function RelayProvider({ children }: RelayProviderProps) {
  const environment = useMemo(() => createRelayEnvironment(), []);

  return (
    <RelayEnvironmentProvider environment={environment}>
      {children}
    </RelayEnvironmentProvider>
  );
}
