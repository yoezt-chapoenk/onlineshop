"use client";

import { createContext, useContext, useEffect, useState } from "react";
import type { ResellerPrices } from "@/lib/pricing";

export interface SessionUser {
  id: string;
  email: string | null;
  fullName: string | null;
  phone: string | null;
  role: "customer" | "reseller" | "wholesale" | "admin";
  resellerStatus: "none" | "pending" | "approved" | "rejected";
}

interface SessionContextValue {
  user: SessionUser | null;
  isLoading: boolean;
  isReseller: boolean;
  /** Null for everyone except approved resellers. */
  resellerPrices: ResellerPrices | null;
}

const SessionContext = createContext<SessionContextValue>({
  user: null,
  isLoading: true,
  isReseller: false,
  resellerPrices: null,
});

export function SessionProvider({
  initialUser,
  children,
}: {
  initialUser: SessionUser | null;
  children: React.ReactNode;
}) {
  const [user, setUser] = useState<SessionUser | null>(initialUser);
  const [isLoading, setIsLoading] = useState(true);
  const [resellerPrices, setResellerPrices] = useState<ResellerPrices | null>(
    null,
  );

  // Refresh once on mount in case the SSR cache is stale.
  useEffect(() => {
    let cancelled = false;
    fetch("/api/me", { cache: "no-store" })
      .then((r) => r.json())
      .then((j: { user: SessionUser | null }) => {
        if (!cancelled) setUser(j.user ?? null);
      })
      .catch(() => {
        // Ignore network errors; keep last known user
      })
      .finally(() => {
        if (!cancelled) setIsLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  // Mirror the server-side gate in /api/orders so cart/checkout never show
  // a price the order handler will refuse to honor.
  const isReseller =
    (user?.role === "reseller" || user?.role === "wholesale") &&
    user?.resellerStatus === "approved";

  useEffect(() => {
    if (!isReseller) return;
    let cancelled = false;
    fetch("/api/reseller-prices", { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : null))
      .then((j: { prices: ResellerPrices } | null) => {
        if (!cancelled && j) setResellerPrices(j.prices);
      })
      .catch(() => {
        // Regular prices stay on screen; the order API still applies the
        // reseller price.
      });
    return () => {
      cancelled = true;
    };
  }, [isReseller]);

  return (
    <SessionContext.Provider
      value={{
        user,
        isLoading,
        isReseller,
        resellerPrices: isReseller ? resellerPrices : null,
      }}
    >
      {children}
    </SessionContext.Provider>
  );
}

export function useSession() {
  return useContext(SessionContext);
}
