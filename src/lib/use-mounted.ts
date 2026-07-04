"use client";

import { useEffect, useState } from "react";
import { hydrateStore } from "@/lib/store";

let rehydrated = false;

/**
 * Returns `false` during SSR and the first client render, then `true` after
 * mount. Also triggers one-time rehydration of the persisted Zustand store.
 * Use this to gate rendering of UI that depends on client-only state so the
 * SSR HTML and first client render match (prevents hydration mismatches).
 */
export function useMounted() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- intentional mount flag
    setMounted(true);
    if (!rehydrated) {
      rehydrated = true;
      hydrateStore();
    }
  }, []);
  return mounted;
}
