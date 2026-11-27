"use client";

import { ArrowRight, Check, X } from "@phosphor-icons/react/ssr";
import { useRef, useState, type KeyboardEvent } from "react";
import { Pictogram } from "@/components/brand/Pictogram";
import { SplitReveal } from "@/components/motion/SplitReveal";
import { fireClasses } from "@/content/fire-classes";
import { equipment, flags, type FireClassId } from "@/content/site";
import { cn } from "@/lib/cn";
import { gsap, useGSAP } from "@/lib/gsap";
import { useScroll } from "@/components/shell/SmoothScroll";
import { useNear } from "@/lib/use-near";
import { loadSvgPlugins, useLoaded } from "@/lib/gsap-load";

const FLAME = "M12 2.6c2.6 3.2 5.3 5.2 5.3 9.3a5.3 5.3 0 0 1-10.6.2c0-2.2 1-3.8 2.2-4.9.4 1.5 1.4 2.6 2.5 2.7-.6-2.6-.1-5 .6-7.3z";
const CHECK = "M5.2 12.6l4.4 4.4 9.2-9.2";

export function FireClassExplorer() {
  const [active, setActive] = useState<FireClassId>("A");
  const root = useRef<HTMLElement>(null);
  const tabs = useRef<Record<string, HTMLButtonElement | null>>({});
  const hasRun = useRef(false);
  const near = useLoaded(useNear(root), loadSvgPlugins);
  const { scrollTo } = useScroll();
  const fc = fireClasses.find((c) => c.id === active)!;
  const range = fc.range
    .filter((id) => flags.showModularInExplorer || id !== "modular")
    .map((id) => equipment.find((e) => e.id === id))
    .filter(Boolean);

  useGSAP(
    () => {
      const el = root.current;
      if (!el || !near || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const glyph = el.querySelector<SVGPathElement>(`[data-glyph="${active}"]`);
      const firstRun = !hasRun.current;
      hasRun.current = true;
      // First run waits for the panel to scroll in; tab changes play immediately.
      const tl = gsap.timeline(firstRun ? { scrollTrigger: { trigger: "#fc-panel", start: "top 80%", once: true } } : {});
      tl.from(el.querySelectorAll(".fc-rise"), { y: 16, opacity: 0, duration: 0.55, stagger: 0.04, ease: "slOut" })
        .from(el.querySelectorAll(".fc-never"), { xPercent: -6, opacity: 0, duration: 0.5, stagger: 0.05, ease: "slOut" }, 0.15);
      if (glyph) {
        gsap.set(glyph, { attr: { d: FLAME } });
        tl.to(glyph, { morphSVG: { shape: CHECK }, duration: 0.5, ease: "slInOut" }, 0.4);
      }
    },
    { dependencies: [active, near], scope: root, revertOnUpdate: true },
  );

  const onKey = (e: KeyboardEvent<HTMLButtonElement>) => {
    const ids = fireClasses.map((c) => c.id);
    const i = ids.indexOf(active);
    const cols = window.matchMedia("(min-width: 1024px)").matches ? 2 : 1;
    let next: number | null = null;
    if (e.key === "ArrowRight") next = (i + 1) % ids.length;
    if (e.key === "ArrowLeft") next = (i - 1 + ids.length) % ids.length;
    if (e.key === "ArrowDown") next = Math.min(ids.length - 1, i + cols);
    if (e.key === "ArrowUp") next = Math.max(0, i - cols);
    if (e.key === "Home") next = 0;
    if (e.key === "End") next = ids.length - 1;
    if (next === null) return;
    e.preventDefault();
    setActive(ids[next]);
    tabs.current[ids[next]]?.focus();
  };

  return (
    <section
      ref={root}
      id="fire-classes"
      data-nav-theme="dark"
      data-surface="dark"
      aria-labelledby="fire-classes-title"
      className="relative isolate overflow-hidden bg-soot-950 text-white"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{ background: "radial-gradient(60% 50% at 85% 10%, rgb(230 65 6 / 0.14), transparent 65%)" }}
      />
      <div className="mx-auto max-w-[1440px] px-5 py-[clamp(80px,10vw,176px)] sm:px-8 lg:px-10">
        <div className="grid grid-cols-12 gap-x-6 gap-y-6">
          <SplitReveal id="fire-classes-title" className="col-span-12 font-display text-display-l font-extrabold uppercase lg:col-span-8">
            Which extinguisher for which fire?
          </SplitReveal>
          <p className="col-span-12 self-end text-body-l text-white/75 lg:col-span-3 lg:col-start-10">Pick what could burn.</p>
        </div>

        <div className="mt-14 grid grid-cols-12 gap-x-6 gap-y-8 lg:mt-20">
          <div
            role="tablist"
            aria-label="Fire classes"
            className="col-span-12 -mx-5 flex snap-x snap-mandatory gap-2 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:-mx-8 sm:px-8 lg:col-span-5 lg:mx-0 lg:grid lg:grid-cols-2 lg:gap-3 lg:overflow-visible lg:p-0 [&::-webkit-scrollbar]:hidden"
          >
            {fireClasses.map((c) => {
              const on = c.id === active;
              return (
                <button
                  key={c.id}
                  ref={(n) => {
                    tabs.current[c.id] = n;
                  }}
                  role="tab"
                  id={`fc-tab-${c.id}`}
                  aria-selected={on}
                  aria-controls="fc-panel"
                  tabIndex={on ? 0 : -1}
                  onClick={() => setActive(c.id)}
                  onKeyDown={onKey}
                  // hover: the class letter lifts, the pictogram grows and the flame glyph flickers in
                  className={cn(
                    "group relative flex w-[132px] shrink-0 snap-start flex-col justify-between gap-6 rounded-sign border p-3.5 text-left transition-[background-color,border-color] duration-300 lg:w-auto lg:p-4",
                    on ? "powder-coat border-red-700 bg-red-700" : "border-white/12 bg-soot-900/60 hover:border-white/30",
                  )}
                >
                  <span className="flex items-start justify-between">
                    <span className="font-display text-[52px] leading-[0.8] font-extrabold transition-transform duration-500 ease-out-expo group-hover:-translate-y-1 lg:text-[64px]">
                      {c.id}
                    </span>
                    <svg
                      viewBox="0 0 24 24"
                      className={cn("size-6 transition-[opacity,scale] duration-300", on ? "opacity-100 group-hover:scale-110" : "opacity-0 group-hover:opacity-50")}
                      aria-hidden="true"
                    >
                      <path
                        data-glyph={c.id}
                        d={FLAME}
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                  <span className="flex items-end justify-between gap-2">
                    <span className="text-[15px] leading-tight font-semibold">{c.name}</span>
                    <Pictogram
                      name={`class-${c.id}`}
                      className={cn(
                        "size-8 shrink-0 transition-[color,scale] duration-500 ease-out-expo group-hover:scale-115",
                        on ? "text-white" : "text-white/55 group-hover:text-white/85",
                      )}
                    />
                  </span>
                </button>
              );
            })}
          </div>

          <div
            id="fc-panel"
            role="tabpanel"
            aria-labelledby={`fc-tab-${active}`}
            className="col-span-12 rounded-card border border-white/10 bg-soot-900/55 p-6 sm:p-8 lg:col-span-7 lg:p-10"
          >
            <p className="fc-rise label-mono text-amber">
              Class {fc.id} · {fc.name}
            </p>
            <p className="fc-rise mt-3 font-display text-[clamp(1.75rem,1.4rem+1.4vw,2.75rem)] leading-[0.98] font-extrabold uppercase">{fc.what}</p>
            <p className="fc-rise mt-3 text-[15px] text-ash">
              <span className="label-mono mr-2 text-white/50">For example</span>
              {fc.examples}
            </p>

            <div className="mt-8 grid gap-8 sm:grid-cols-2">
              <div>
                <p className="fc-rise label-mono text-white/60">Use</p>
                <ul className="mt-3 space-y-2.5">
                  {fc.use.map((u) => (
                    <li key={u} className="fc-rise flex gap-2.5 text-[16px] leading-snug">
                      <Check weight="bold" className="mt-0.5 size-4 shrink-0 text-amber" aria-hidden />
                      {u}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="fc-rise label-mono text-white/60">Never</p>
                {fc.never.length ? (
                  <ul className="mt-3 space-y-2.5">
                    {fc.never.map((n) => (
                      <li key={n} className="fc-never flex gap-2.5 border-l-2 border-red pl-3 text-[16px] leading-snug">
                        <X weight="bold" className="mt-0.5 size-4 shrink-0 text-red" aria-hidden />
                        {n}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="fc-rise mt-3 text-[15px] text-ash">No special warning beyond the basics: raise the alarm first.</p>
                )}
              </div>
            </div>

            <div className="mt-9 border-t border-white/10 pt-6">
              <p className="fc-rise label-mono text-white/60">From our range</p>
              {range.length ? (
                <ul className="fc-rise mt-3 flex flex-wrap gap-2">
                  {range.map((r) => (
                    <li key={r!.id}>
                      <a
                        href="#equipment"
                        onClick={(e) => {
                          e.preventDefault();
                          scrollTo("#equipment");
                        }}
                        className="group inline-flex h-11 items-center gap-2 rounded-full border border-white/18 px-4 text-[15px] font-semibold transition-colors duration-200 hover:border-white/45 hover:bg-white/6"
                      >
                        {r!.name}
                        <ArrowRight weight="bold" className="size-3.5 text-amber transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden />
                      </a>
                    </li>
                  ))}
                </ul>
              ) : null}
              {fc.ask && <p className="fc-rise mt-3 text-[15px] text-white/80">{fc.ask}</p>}
            </div>

            <p className="mt-8 text-[13px] leading-relaxed text-white/50">
              General guidance from IS 2190 and IS 15683. A site survey decides what you need. In a fire, call 101 or 112 first.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
