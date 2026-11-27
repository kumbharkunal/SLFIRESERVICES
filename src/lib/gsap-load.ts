"use client";

import { useEffect, useState } from "react";

/**
 * GSAP plugins that are only needed below the fold load on demand, so they stay out of the first JS chunk.
 * Importing the module registers the plugins (see gsap-svg.ts / gsap-text.ts).
 */
export const loadSvgPlugins = () => import("./gsap-svg");
export const loadTextPlugins = () => import("./gsap-text");

/** True once `when` is true and the loader has resolved. */
export function useLoaded(when: boolean, loader: () => Promise<unknown>) {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    if (!when || ready) return;
    let alive = true;
    loader().then(() => alive && setReady(true));
    return () => {
      alive = false;
    };
  }, [when, ready, loader]);
  return ready;
}
