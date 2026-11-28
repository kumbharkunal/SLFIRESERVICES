"use client";

import { ArrowUpRight, Check } from "@phosphor-icons/react/ssr";
import { useRef, useState, type KeyboardEvent } from "react";
import { SignTile } from "@/components/brand/Brand";
import type { PictogramName } from "@/components/brand/Pictogram";
import { SplitReveal } from "@/components/motion/SplitReveal";
import { SlotImage, slotInfo } from "@/components/ui/SlotImage";
import { engineering, systems, whatsappUrl, type SystemId } from "@/content/site";
import { cn } from "@/lib/cn";
import { gsap, useGSAP } from "@/lib/gsap";
import { mq } from "@/lib/motion";
import { useNear } from "@/lib/use-near";
import { loadSvgPlugins, useLoaded } from "@/lib/gsap-load";

const picto: Record<SystemId, PictogramName> = { hydrant: "hydrant", alarm: "alarm", pipeline: "pipeline" };
const code: Record<SystemId, string> = { hydrant: "SYS · HYD", alarm: "SYS · ALM", pipeline: "SYS · PIP" };
// The schematic card sits on the quiet side of each photo, clear of its subject (hydrant: technician on the
// left; alarm: technician and panel on the right; pipeline: gauge in the middle, pipe runs along the bottom).
const cardSide: Record<SystemId, "left" | "right"> = { hydrant: "right", alarm: "left", pipeline: "left" };

/** Line schematics drawn over the photo plate (viewBox 0 0 240 150). */
function Schematic({ id }: { id: SystemId }) {
  const s = { fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round", strokeLinejoin: "round" } as const;
  if (id === "hydrant")
    return (
      <svg viewBox="0 0 240 150" className="schematic h-full w-full" aria-hidden="true">
        <path {...s} d="M40 138V14" />
        {[34, 66, 98].map((y) => (
          <g key={y}>
            <path {...s} d={`M40 ${y}h22`} />
            <circle {...s} cx="70" cy={y} r="7" />
            <path {...s} d={`M70 ${y - 7}v-5h6`} />
          </g>
        ))}
        <rect {...s} x="96" y="54" width="44" height="58" rx="3" />
        <circle {...s} cx="118" cy="83" r="13" />
        <circle {...s} cx="118" cy="83" r="4" />
        <path {...s} d="M40 138h120" />
        <circle {...s} cx="176" cy="128" r="11" />
        <path {...s} d="M160 138h44M187 128h22v-24" />
        <path {...s} strokeDasharray="3 4" d="M8 14h232" />
        <text x="10" y="10" className="schematic-label fill-current" fontSize="6.4" fontFamily="var(--font-mono)" letterSpacing="1" textLength="220" lengthAdjust="spacingAndGlyphs">RISER · LANDING VALVES · HOSE BOX · PUMP</text>
      </svg>
    );
  if (id === "alarm")
    return (
      <svg viewBox="0 0 240 150" className="schematic h-full w-full" aria-hidden="true">
        <rect {...s} x="14" y="54" width="46" height="62" rx="3" />
        <path {...s} d="M22 66h30M22 76h18" />
        {[24, 34, 44].map((x) => (
          <circle key={x} {...s} cx={x} cy="102" r="2.6" />
        ))}
        <path {...s} d="M60 70H96V30h112v94H96V96H60" />
        {[[120, 30], [160, 30], [200, 30]].map(([x, y]) => (
          <g key={x}>
            <circle {...s} cx={x} cy={y} r="8" />
            <circle {...s} cx={x} cy={y} r="3" />
          </g>
        ))}
        {[[208, 60], [208, 96]].map(([x, y]) => (
          <rect key={y} {...s} x={x - 7} y={y - 7} width="14" height="14" rx="2" />
        ))}
        {[[150, 124], [118, 124]].map(([x, y]) => (
          <path key={x} {...s} d={`M${x - 8} ${y + 1}a8 8 0 0 1 16 0`} />
        ))}
        <text x="14" y="140" className="schematic-label fill-current" fontSize="6.4" fontFamily="var(--font-mono)" letterSpacing="1" textLength="212" lengthAdjust="spacingAndGlyphs">PANEL · DETECTORS · CALL POINTS · SOUNDERS</text>
      </svg>
    );
  return (
    <svg viewBox="0 0 240 150" className="schematic h-full w-full" aria-hidden="true">
      {[52, 108].map((x) => (
        <g key={x}>
          <circle {...s} cx={x} cy="112" r="16" />
          <path {...s} d={`M${x} 96V62`} />
          <path {...s} d={`M${x - 7} 78h14l-7 9z`} />
        </g>
      ))}
      <path {...s} d="M30 62h178" />
      <path {...s} d="M208 62V18h20" />
      <path {...s} d="M150 62v28h40" />
      <circle {...s} cx="196" cy="90" r="9" />
      <path {...s} d="M196 90l5-5" />
      <path {...s} d="M30 62V40M24 40h12" />
      <path {...s} strokeDasharray="3 4" d="M10 136h220" />
      <text x="12" y="146" className="schematic-label fill-current" fontSize="6.4" fontFamily="var(--font-mono)" letterSpacing="1" textLength="180" lengthAdjust="spacingAndGlyphs">PUMP SET · HEADER · VALVES · GAUGE</text>
    </svg>
  );
}

export function Systems() {
  const [active, setActive] = useState<SystemId>("hydrant");
  const root = useRef<HTMLElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const tabs = useRef<Record<string, HTMLButtonElement | null>>({});
  const prev = useRef<SystemId>("hydrant");
  const hasRun = useRef(false);
  const near = useLoaded(useNear(root), loadSvgPlugins);
  const sys = systems.find((s) => s.id === active)!;

  // Panel change: photo plate wipes, schematic redraws, scope lines rise.
  useGSAP(
    () => {
      const el = panel.current;
      if (!el || !near) return;
      const order = systems.map((s) => s.id);
      const dir = order.indexOf(active) >= order.indexOf(prev.current) ? 1 : -1;
      prev.current = active;
      const firstRun = !hasRun.current;
      hasRun.current = true;
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // First run waits for the section to scroll in; tab changes play immediately.
        const tl = gsap.timeline(firstRun ? { scrollTrigger: { trigger: el, start: "top 78%", once: true } } : {});
        tl.fromTo(
          el.querySelector(".plate"),
          { clipPath: dir > 0 ? "inset(0% 0% 0% 100%)" : "inset(0% 100% 0% 0%)" },
          { clipPath: "inset(0% 0% 0% 0%)", duration: 0.85, ease: "slInOut" },
        )
          .from(el.querySelectorAll(".schematic path, .schematic circle, .schematic rect"), { drawSVG: 0, duration: 1.1, stagger: 0.025, ease: "slInOut" }, 0.25)
          .from(el.querySelectorAll(".scope-line"), { yPercent: 110, duration: 0.7, stagger: 0.05, ease: "slOut" }, 0.1);
      });
      mm.add(mq.reduce, () => {
        gsap.from(el, { opacity: 0.4, duration: 0.25, ease: "none" });
      });
    },
    { dependencies: [active, near], scope: root, revertOnUpdate: true },
  );

  const onKey = (e: KeyboardEvent<HTMLButtonElement>) => {
    const ids = systems.map((s) => s.id);
    const i = ids.indexOf(active);
    let next: number | null = null;
    if (e.key === "ArrowDown" || e.key === "ArrowRight") next = (i + 1) % ids.length;
    if (e.key === "ArrowUp" || e.key === "ArrowLeft") next = (i - 1 + ids.length) % ids.length;
    if (e.key === "Home") next = 0;
    if (e.key === "End") next = ids.length - 1;
    if (next === null) return;
    e.preventDefault();
    setActive(ids[next]);
    tabs.current[ids[next]]?.focus();
  };

  // Swipe between systems on touch.
  const touch = useRef<{ x: number; y: number } | null>(null);
  const onTouchEnd = (e: React.TouchEvent) => {
    if (!touch.current) return;
    const dx = e.changedTouches[0].clientX - touch.current.x;
    const dy = e.changedTouches[0].clientY - touch.current.y;
    touch.current = null;
    if (Math.abs(dx) < 50 || Math.abs(dy) > Math.abs(dx)) return;
    const ids = systems.map((s) => s.id);
    const i = ids.indexOf(active);
    setActive(ids[(i + (dx < 0 ? 1 : -1) + ids.length) % ids.length]);
  };

  return (
    <section ref={root} id="systems" data-nav-theme="light" aria-labelledby="systems-title" className="relative bg-paper">
      <div className="mx-auto max-w-[1440px] px-5 pt-[clamp(72px,9vw,150px)] pb-[clamp(80px,10vw,176px)] sm:px-8 lg:px-10">
        <div className="grid grid-cols-12 gap-x-6 gap-y-6">
          <SplitReveal id="systems-title" className="col-span-12 font-display text-display-l font-extrabold text-soot-950 uppercase lg:col-span-7">
            Systems we install
          </SplitReveal>
          <p className="col-span-12 self-end text-body-l text-charcoal lg:col-span-4 lg:col-start-9">
            From the pump room to the last call point. Our own crew fits it, tests it under pressure and hands it over working.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-12 gap-x-6 gap-y-8 lg:mt-20">
          {/* Sign-tile tabs: sticky index on desktop, segmented control on mobile */}
          <div className="col-span-12 lg:col-span-4">
            <div
              role="tablist"
              aria-label="Fire protection systems"
              aria-orientation="vertical"
              className="sticky top-[76px] z-10 -mx-5 flex gap-2 bg-paper/92 px-5 py-2 backdrop-blur-md sm:-mx-8 sm:px-8 lg:top-28 lg:mx-0 lg:flex-col lg:gap-3 lg:bg-transparent lg:p-0 lg:backdrop-blur-none"
            >
              {systems.map((s) => {
                const on = s.id === active;
                return (
                  <button
                    key={s.id}
                    ref={(n) => {
                      tabs.current[s.id] = n;
                    }}
                    role="tab"
                    id={`tab-${s.id}`}
                    aria-selected={on}
                    aria-controls="systems-panel"
                    tabIndex={on ? 0 : -1}
                    onClick={() => setActive(s.id)}
                    onKeyDown={onKey}
                    className={cn(
                      "group flex min-w-0 flex-1 flex-col items-center gap-1.5 rounded-card border p-2 text-center transition-[background-color,border-color,box-shadow] duration-300 lg:flex-none lg:flex-row lg:gap-4 lg:p-3 lg:text-left",
                      on
                        ? "border-soot-950/10 bg-white shadow-[0_18px_40px_-22px_rgb(42_37_34/0.45)]"
                        : "border-transparent hover:border-soot-950/10 hover:bg-white/60",
                    )}
                  >
                    {/* hover: the sign tips like a hanging plate, the label steps in, the status dot swells */}
                    <SignTile
                      name={picto[s.id]}
                      size="md"
                      className={cn(
                        "max-lg:size-9 transition-transform duration-500 ease-out-expo group-hover:-rotate-6",
                        on && "lg:scale-105 lg:group-hover:scale-110",
                      )}
                    />
                    <span className="min-w-0 transition-transform duration-500 ease-out-expo lg:group-hover:translate-x-1">
                      <span className="label-mono hidden text-stone lg:block">{code[s.id]}</span>
                      <span className="block font-display text-[clamp(1.05rem,0.95rem+0.6vw,1.75rem)] leading-none font-extrabold text-soot-950 uppercase lg:mt-1.5">
                        <span className="lg:hidden">{s.short}</span>
                        <span className="hidden lg:inline">{s.name}</span>
                      </span>
                    </span>
                    <span
                      aria-hidden="true"
                      className={cn(
                        "ml-auto hidden size-2.5 rounded-full transition-[background-color,scale] duration-300 group-hover:scale-150 lg:block",
                        on ? "bg-red" : "bg-soot-950/15 group-hover:bg-red/60",
                      )}
                    />
                  </button>
                );
              })}
            </div>
          </div>

          <div
            ref={panel}
            id="systems-panel"
            role="tabpanel"
            aria-labelledby={`tab-${active}`}
            className="col-span-12 lg:col-span-8"
            onTouchStart={(e) => (touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY })}
            onTouchEnd={onTouchEnd}
          >
            <div className="plate relative overflow-hidden rounded-card bg-soot-950">
              {slotInfo(sys.image as "systems-hydrant").placeholder ? (
                // No photo yet: the system's schematic becomes the plate (swaps to the photo once one is added).
                <div className="dot-grid-dark relative grid aspect-[3/2] place-items-center p-[6%] text-amber">
                  <div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ background: "radial-gradient(60% 70% at 50% 100%, rgb(248 153 8 / 0.14), transparent 70%)" }} />
                  <div className="relative aspect-[240/150] w-full max-w-[720px] [&_.schematic-label]:hidden">
                    <Schematic id={active} />
                  </div>
                  <span className="label-mono absolute top-4 left-5 text-white/55">{code[active]} · schematic</span>
                </div>
              ) : (
                <>
                  <SlotImage slot={sys.image as "systems-hydrant"} sizes="(min-width: 1024px) 62vw, 100vw" className="aspect-[3/2]" />
                  {/* Corner card, never over the photo's subject; on phones it stays small and drops its tiny label. */}
                  <div
                    className={cn(
                      "pointer-events-none absolute bottom-3 w-[46%] rounded-[10px] border border-white/10 bg-soot-950/72 p-2 text-amber backdrop-blur-md sm:bottom-5 sm:w-[min(48%,340px)] sm:p-4",
                      cardSide[active] === "left" ? "left-3 sm:left-5" : "right-3 sm:right-5",
                    )}
                  >
                    <div className="dot-grid-dark aspect-[240/150] w-full max-sm:[&_.schematic-label]:hidden">
                      <Schematic id={active} />
                    </div>
                  </div>
                </>
              )}
            </div>

            <div className="mt-8 grid gap-6 md:grid-cols-12 md:gap-8">
              <p className="text-body-l text-soot-900 md:col-span-6">{sys.lead}</p>
              <ul className="md:col-span-6">
                {sys.scope.map((line) => (
                  <li key={line} className="overflow-hidden border-b border-soot-950/10 first:border-t">
                    <span className="scope-line flex items-start gap-3 py-3 text-[16px] text-charcoal">
                      <Check weight="bold" className="mt-1 size-4 shrink-0 text-red-700" aria-hidden />
                      {line}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            <a
              href={whatsappUrl(`Hi SL Fire Service, I'd like to talk about ${sys.name.toLowerCase()} for my site.`)}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-8 inline-flex items-center gap-2 text-[16px] font-semibold text-red-700"
            >
              <span className="link-draw">
                Ask us about {sys.name.toLowerCase()}
              </span>
              <ArrowUpRight weight="bold" className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
            </a>
          </div>
        </div>

        {/* Engineering & building services, as a typographic index */}
        <div className="mt-[clamp(72px,8vw,128px)] border-t border-soot-950/15 pt-8">
          <div className="grid grid-cols-12 gap-x-6 gap-y-8">
            <h3 className="col-span-12 font-display text-h3 font-extrabold text-soot-950 uppercase lg:col-span-3">Also on our sites</h3>
            <ul className="col-span-12 grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:col-span-9 lg:grid-cols-3">
              {engineering.map((e) => (
                <li key={e.name}>
                  <p className="text-[17px] font-semibold text-soot-900">{e.name}</p>
                  <p className="mt-1 text-small text-stone">{e.note}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
