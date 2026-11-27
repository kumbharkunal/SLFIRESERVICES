"use client";

import Lenis from "lenis";
import { createContext, useContext, useEffect, useMemo, useRef, type ReactNode } from "react";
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
  // Lenis lives in a ref, not state: the context value must never change while Suspense islands hydrate,
  // or React abandons their server HTML and client-renders them.
  const lenisRef = useRef<Lenis | null>(null);
  const reduced = useRef(false);

  useEffect(() => {
    reduced.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let tick: ((time: number) => void) | null = null;

    if (!reduced.current) {
      // Wheel is smoothed; touch keeps native momentum (syncTouch off). One RAF: Lenis runs on GSAP's ticker.
      const instance = new Lenis({
        autoRaf: false,
        lerp: 0.115,
        smoothWheel: true,
        syncTouch: false,
        anchors: false,
        stopInertiaOnNavigate: true,
      });
      instance.on("scroll", ScrollTrigger.update);
      tick = (time: number) => instance.raf(time * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
      lenisRef.current = instance;
    }

    // QA hook: ?debug exposes ScrollTrigger for inspection.
    if (new URLSearchParams(window.location.search).has("debug")) (window as unknown as { __ST: unknown }).__ST = ScrollTrigger;

    // ScrollTrigger already re-measures on DOMContentLoaded and load. Fonts that finish after load
    // (the lazily used mono face) can still move things, so re-measure once more only in that case.
    let live = true;
    document.fonts?.ready
      .then(() => {
        if (live && document.readyState === "complete") ScrollTrigger.refresh();
      })
      .catch(() => {});

    return () => {
      live = false;
      if (tick) gsap.ticker.remove(tick);
      lenisRef.current?.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Stable API (created once): every function reads Lenis from the ref at call time.
  const api = useMemo<ScrollApi>(
    () => ({
      get lenis() {
        return lenisRef.current;
      },
      scrollTo: (target, opts = {}) => {
        const offset = opts.offset ?? NAV_OFFSET;
        const el = typeof target === "string" ? document.querySelector<HTMLElement>(target) : target;
        if (el === null) return;
        const lenis = lenisRef.current;
        if (lenis) {
          lenis.scrollTo(el, { offset, duration: 1.15, easing: easeOutExpo, immediate: opts.immediate });
          return;
        }
        const top = typeof el === "number" ? el : el.getBoundingClientRect().top + window.scrollY + offset;
        window.scrollTo({ top, behavior: reduced.current || opts.immediate ? "auto" : "smooth" });
      },
      lock: () => {
        lenisRef.current?.stop();
        // Lenis' own `lenis-stopped` class clips overflow; this covers reduced motion (no Lenis) and iOS.
        document.documentElement.style.overflow = "hidden";
        document.documentElement.style.overscrollBehavior = "none";
      },
      unlock: () => {
        document.documentElement.style.overflow = "";
        document.documentElement.style.overscrollBehavior = "";
        lenisRef.current?.start();
      },
    }),
    [],
  );
  return <ScrollContext.Provider value={api}>{children}</ScrollContext.Provider>;
}
