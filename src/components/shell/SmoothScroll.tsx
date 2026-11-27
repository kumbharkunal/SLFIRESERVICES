"use client";

import Lenis from "lenis";
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";

type ScrollTarget = string | number | HTMLElement;

type ScrollApi = {
  lenis: Lenis | null;
  /** Scroll to a section, accounting for the floating nav. */
  scrollTo: (target: ScrollTarget, opts?: { offset?: number; immediate?: boolean }) => void;
  /** Freeze page scroll (menu open). Restores with no jump. */
  lock: () => void;
  unlock: () => void;
};

const ScrollContext = createContext<ScrollApi>({
  lenis: null,
  scrollTo: () => {},
  lock: () => {},
  unlock: () => {},
});

export const useScroll = () => useContext(ScrollContext);

/** Space kept above a section when we scroll to it (floating nav + breathing room). */
export const NAV_OFFSET = -84;

const easeOutExpo = (t: number) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t));

export function SmoothScroll({ children }: { children: ReactNode }) {
  const [lenis, setLenis] = useState<Lenis | null>(null);
  const reduced = useRef(false);

  useEffect(() => {
    reduced.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let instance: Lenis | null = null;
    let tick: ((time: number) => void) | null = null;

    if (!reduced.current) {
      // Wheel is smoothed; touch keeps native momentum (syncTouch off). One RAF: Lenis runs on GSAP's ticker.
      instance = new Lenis({
        autoRaf: false,
        lerp: 0.115,
        smoothWheel: true,
        syncTouch: false,
        anchors: false,
        stopInertiaOnNavigate: true,
      });
      instance.on("scroll", ScrollTrigger.update);
      tick = (time: number) => instance?.raf(time * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
      setLenis(instance);
    }

    // Layout settles after fonts and images; re-measure every trigger then.
    const refresh = () => ScrollTrigger.refresh();
    document.fonts?.ready.then(refresh).catch(() => {});
    window.addEventListener("load", refresh, { once: true });

    return () => {
      window.removeEventListener("load", refresh);
      if (tick) gsap.ticker.remove(tick);
      instance?.destroy();
      setLenis(null);
    };
  }, []);

  const scrollTo = useCallback<ScrollApi["scrollTo"]>(
    (target, opts = {}) => {
      const offset = opts.offset ?? NAV_OFFSET;
      const el = typeof target === "string" ? document.querySelector<HTMLElement>(target) : target;
      if (el === null) return;
      if (lenis) {
        lenis.scrollTo(el, { offset, duration: 1.15, easing: easeOutExpo, immediate: opts.immediate });
        return;
      }
      const top = typeof el === "number" ? el : el.getBoundingClientRect().top + window.scrollY + offset;
      window.scrollTo({ top, behavior: reduced.current || opts.immediate ? "auto" : "smooth" });
    },
    [lenis],
  );

  const lock = useCallback(() => {
    if (lenis) lenis.stop();
    // Lenis' own `lenis-stopped` class clips overflow; this covers reduced motion (no Lenis) and iOS.
    document.documentElement.style.overflow = "hidden";
    document.documentElement.style.overscrollBehavior = "none";
  }, [lenis]);

  const unlock = useCallback(() => {
    document.documentElement.style.overflow = "";
    document.documentElement.style.overscrollBehavior = "";
    if (lenis) lenis.start();
  }, [lenis]);

  const api = useMemo(() => ({ lenis, scrollTo, lock, unlock }), [lenis, scrollTo, lock, unlock]);
  return <ScrollContext.Provider value={api}>{children}</ScrollContext.Provider>;
}
