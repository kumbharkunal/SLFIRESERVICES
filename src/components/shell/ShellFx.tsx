"use client";

import { useEffect, useRef, useState } from "react";
import { whatsappUrl } from "@/content/site";
import { cn } from "@/lib/cn";
import { gsap, ScrollTrigger } from "@/lib/gsap";

/** 2 px progress line in the logo's own gradient. */
export function ProgressLine() {
  const bar = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = bar.current;
    if (!el) return;
    const set = gsap.quickSetter(el, "scaleX");
    const st = ScrollTrigger.create({ start: 0, end: "max", onUpdate: (self) => set(self.progress) });
    set(st.progress);
    return () => st.kill();
  }, []);
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[2px]">
      <div ref={bar} className="fire-gradient h-full origin-left scale-x-0" />
    </div>
  );
}

/** Warm ember glow that follows a fine pointer — only over the dark "heat" sections. */
export function CursorGlow() {
  const dot = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = dot.current;
    if (!el) return;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!fine.matches || reduce.matches) return;
    const x = gsap.quickTo(el, "x", { duration: 0.55, ease: "power3.out" });
    const y = gsap.quickTo(el, "y", { duration: 0.55, ease: "power3.out" });
    let shown = false;
    const onMove = (e: PointerEvent) => {
      x(e.clientX);
      y(e.clientY);
      const overDark = !!(e.target as Element | null)?.closest?.('[data-surface="dark"]');
      if (overDark !== shown) {
        shown = overDark;
        gsap.to(el, { opacity: overDark ? 1 : 0, duration: 0.35, overwrite: "auto" });
      }
    };
    const onLeave = () => {
      shown = false;
      gsap.to(el, { opacity: 0, duration: 0.3, overwrite: "auto" });
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, []);
  return (
    <div
      ref={dot}
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-[5] -mt-[140px] -ml-[140px] size-[280px] rounded-full opacity-0 mix-blend-screen"
      style={{ background: "radial-gradient(circle, rgb(248 153 8 / 0.16), rgb(230 65 6 / 0.06) 42%, transparent 70%)" }}
    />
  );
}

/** Floating WhatsApp button: appears once the hero's own CTAs have scrolled away; hides while the menu is open. */
export function WhatsAppFab() {
  const [pastHero, setPastHero] = useState(false);
  const [nearEnd, setNearEnd] = useState(false);
  useEffect(() => {
    const hero = document.getElementById("top");
    const ends = [document.getElementById("contact"), document.querySelector("footer")].filter(Boolean) as Element[];
    const seen = new Set<Element>();
    const heroIo = new IntersectionObserver(([entry]) => setPastHero(!entry.isIntersecting), { rootMargin: "0px 0px -35% 0px" });
    // Contact and the footer carry their own WhatsApp links, so the floating button steps aside there.
    const endIo = new IntersectionObserver((entries) => {
      entries.forEach((e) => (e.isIntersecting ? seen.add(e.target) : seen.delete(e.target)));
      setNearEnd(seen.size > 0);
    });
    if (hero) heroIo.observe(hero);
    ends.forEach((el) => endIo.observe(el));
    return () => {
      heroIo.disconnect();
      endIo.disconnect();
    };
  }, []);
  const visible = pastHero && !nearEnd;
  return (
    <aside aria-label="Quick contact">
    <a
      href={whatsappUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with SL Fire Service on WhatsApp"
      className={cn(
        "wa-fab fixed z-40 grid size-14 place-items-center rounded-full bg-white",
        "right-[max(16px,calc(env(safe-area-inset-right)+12px))] bottom-[max(16px,calc(env(safe-area-inset-bottom)+12px))]",
        "shadow-[0_10px_30px_rgb(21_17_14/0.28),inset_0_0_0_1px_rgb(21_17_14/0.06)]",
        "transition-[opacity,translate,scale] duration-500 ease-out-expo active:scale-95",
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0",
      )}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/icons/social/whatsapp.svg" alt="" width={30} height={30} className="size-[30px]" />
    </a>
    </aside>
  );
}

/** Marks the first-visit intro as seen (CSS keyframes check html.intro-seen). */
export function IntroFlag() {
  useEffect(() => {
    const t = setTimeout(() => {
      try {
        sessionStorage.setItem("slfs-intro", "1");
      } catch {}
    }, 1400);
    return () => clearTimeout(t);
  }, []);
  return null;
}
