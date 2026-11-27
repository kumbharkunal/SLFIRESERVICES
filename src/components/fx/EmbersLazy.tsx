"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const Embers = dynamic(() => import("./Embers"), { ssr: false });

/** Loads the ember canvas after first paint and idle time; never under reduced motion. */
export function EmbersLazy() {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const w = window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number };
    let id: number | undefined;
    const go = () => setReady(true);
    if (w.requestIdleCallback) id = w.requestIdleCallback(go, { timeout: 1200 });
    else id = window.setTimeout(go, 600);
    return () => {
      if (id === undefined) return;
      if ("cancelIdleCallback" in window) (window as Window & { cancelIdleCallback: (n: number) => void }).cancelIdleCallback(id);
      clearTimeout(id);
    };
  }, []);
  return ready ? <Embers /> : null;
}
