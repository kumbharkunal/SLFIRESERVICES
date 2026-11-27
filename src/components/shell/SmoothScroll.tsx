"use client";

import Lenis from "lenis";
import { createContext, useContext, useEffect, useMemo, useRef, type ReactNode } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";

type ScrollTarget = string | number | HTMLElement;

type ScrollApi = {
  lenis: Lenis | null;
  /**
   * Scroll to a section. The space kept clear of the floating nav is the target's CSS `scroll-margin-top`
   * (globals.css → section[id]); Lenis honours it, as do native jumps. `offset` adds to it.
   */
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

const easeOutExpo = (t: number) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t));

type IdleWindow = Window & {
  requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number;
  cancelIdleCallback?: (id: number) => void;
};

/** Render every section still deferred (see shell/Defer.tsx). Returns true if anything changed. */
function renderDeferred() {
  const left = document.querySelectorAll(".cv-defer");
  left.forEach((el) => el.classList.remove("cv-defer"));
  return left.length > 0;
}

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

    // Deferred sections render one per idle period once the page has loaded (each is a small layout, never a
    // long task); when the last one is in, every trigger is re-measured against the real heights. While the
    // visitor is scrolling nothing is added (sections near the viewport render by themselves anyway), so the
    // extra layout never lands in a scroll frame on a slow phone.
    const w = window as IdleWindow;
    let idleId: number | undefined;
    let timer: ReturnType<typeof setTimeout> | undefined;
    let lastScroll = 0;
    const onScroll = () => (lastScroll = performance.now());
    window.addEventListener("scroll", onScroll, { passive: true });
    const step = () => {
      if (!live) return;
      if (performance.now() - lastScroll < 450) {
        timer = setTimeout(schedule, 250);
        return;
      }
      const next = document.querySelector(".cv-defer");
      if (!next) {
        ScrollTrigger.refresh();
        return;
      }
      next.classList.remove("cv-defer");
      schedule();
    };
    const schedule = () => {
      if (w.requestIdleCallback) idleId = w.requestIdleCallback(step, { timeout: 800 });
      else timer = setTimeout(step, 60);
    };
    const startRendering = () => (timer = setTimeout(schedule, 400));
    if (document.readyState === "complete") startRendering();
    else window.addEventListener("load", startRendering, { once: true });

    return () => {
      live = false;
      window.removeEventListener("load", startRendering);
      window.removeEventListener("scroll", onScroll);
      clearTimeout(timer);
      if (idleId !== undefined) w.cancelIdleCallback?.(idleId);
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
        // A long scroll must not be measured against placeholder heights: render everything first.
        if (renderDeferred()) ScrollTrigger.refresh();
        const offset = opts.offset ?? 0;
        const el = typeof target === "string" ? document.querySelector<HTMLElement>(target) : target;
        if (el === null) return;
        const lenis = lenisRef.current;
        if (lenis) {
          lenis.scrollTo(el, { offset, duration: 1.15, easing: easeOutExpo, immediate: opts.immediate });
          return;
        }
        const margin = typeof el === "number" ? 0 : Number.parseFloat(getComputedStyle(el).scrollMarginTop) || 0;
        const top = typeof el === "number" ? el : el.getBoundingClientRect().top + window.scrollY - margin + offset;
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
