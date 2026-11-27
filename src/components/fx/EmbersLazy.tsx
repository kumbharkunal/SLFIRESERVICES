"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const Embers = dynamic(() => import("./Embers"), { ssr: false });

type IdleWindow = Window & {
  requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number;
  cancelIdleCallback?: (id: number) => void;
};
type DeviceNavigator = Navigator & { connection?: { saveData?: boolean }; deviceMemory?: number };

/**
 * Starts the ember canvas after the page has loaded and gone idle, so the particles never compete with
 * first paint, hydration or the gauge sweep. Skipped under reduced motion, with Save-Data on, and on
 * low-memory phones; the hero keeps its static glow in those cases.
 */
export function EmbersLazy() {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const nav = navigator as DeviceNavigator;
    if (nav.connection?.saveData || (nav.deviceMemory !== undefined && nav.deviceMemory <= 2)) return;

    const w = window as IdleWindow;
    let idle: number | undefined;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const start = () => {
      timer = setTimeout(() => {
        if (w.requestIdleCallback) idle = w.requestIdleCallback(() => setReady(true), { timeout: 2000 });
        else setReady(true);
      }, 700);
    };
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });
    return () => {
      window.removeEventListener("load", start);
      clearTimeout(timer);
      if (idle !== undefined) w.cancelIdleCallback?.(idle);
    };
  }, []);
  return ready ? <Embers /> : null;
}
