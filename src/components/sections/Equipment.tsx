"use client";

import { ArrowUpRight } from "@phosphor-icons/react/ssr";
import { useLayoutEffect, useRef, useState, type KeyboardEvent } from "react";
import { EquipmentDrawing, EXT_CAPS, extBand, extBody, extHeadY, extHose } from "@/components/brand/Drawings";
import { Pictogram } from "@/components/brand/Pictogram";
import { SplitReveal } from "@/components/motion/SplitReveal";
import { pass } from "@/content/fire-classes";
import { equipment, quoteMessage, whatsappUrl, type EquipmentItem } from "@/content/site";
import { cn } from "@/lib/cn";
import { gsap, useGSAP } from "@/lib/gsap";
import { DrawSVGPlugin, MorphSVGPlugin } from "@/lib/gsap-svg";

const groups = ["Extinguishers", "Alarm panels", "Hydrant & pump"] as const;
const reduced = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function useCap(item: EquipmentItem) {
  const [cap, setCap] = useState(item.capacities?.includes("4 kg") ? "4 kg" : item.capacities?.[0]);
  return [cap, setCap] as const;
}

/** An extinguisher-style label: capacity, agent, classes, specs, P.A.S.S., quote. */
function LabelCard({ item, compact = false, animateKey }: { item: EquipmentItem; compact?: boolean; animateKey?: string }) {
  const [cap, setCap] = useCap(item);
  const card = useRef<HTMLDivElement>(null);
  const prevCap = useRef(cap);

  // Morph the cylinder between capacities.
  useLayoutEffect(() => {
    const from = prevCap.current;
    prevCap.current = cap;
    if (!card.current || item.drawing !== "extinguisher" || !from || !cap || from === cap || reduced()) return;
    void MorphSVGPlugin;
    const q = gsap.utils.selector(card.current);
    const d = { duration: 0.7, ease: "slInOut" };
    gsap.from(q(".ext-body, .ext-body-line"), { morphSVG: extBody(from), ...d });
    gsap.from(q(".ext-band"), { morphSVG: extBand(from), ...d });
    gsap.from(q(".ext-hose"), { morphSVG: extHose(from), ...d });
    gsap.fromTo(q(".ext-head"), { attr: { transform: `translate(0 ${extHeadY(from)})` } }, { attr: { transform: `translate(0 ${extHeadY(cap)})` }, ...d });
    gsap.from(q(".cap-figure"), { yPercent: 40, opacity: 0, duration: 0.45, ease: "slOut" });
  }, [cap, item.drawing]);

  // New item on the desktop card: drawing draws on, fills fade in, copy rises.
  useGSAP(
    () => {
      if (!animateKey || !card.current || reduced()) return;
      void DrawSVGPlugin;
      const q = gsap.utils.selector(card.current);
      const tl = gsap.timeline();
      tl.from(q("[data-draw]"), { drawSVG: 0, duration: 1, stagger: 0.02, ease: "slInOut" })
        .from(q("[data-fill]"), { opacity: 0, duration: 0.6, ease: "none" }, 0.35)
        .from(q(".card-rise"), { y: 14, opacity: 0, duration: 0.6, stagger: 0.05, ease: "slOut" }, 0.05);
    },
    { dependencies: [animateKey], scope: card, revertOnUpdate: true },
  );

  return (
    <div
      ref={card}
      className={cn(
        "relative overflow-hidden rounded-card border border-soot-950/12 bg-white shadow-[0_30px_70px_-40px_rgb(42_37_34/0.55)]",
        compact ? "w-[86vw] max-w-[380px] shrink-0 snap-center" : "w-full",
      )}
    >
      {/* label header strip */}
      <div className="powder-coat flex items-center justify-between bg-red px-4 py-2.5 text-white">
        <span className="label-mono">SL Fire Service · {item.group}</span>
        <span className="label-mono opacity-80">Supply · install</span>
      </div>

      <div className={cn("grid gap-5 p-5", compact ? "" : "sm:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] sm:gap-7 sm:p-7")}>
        <div className="dot-grid relative aspect-[200/260] rounded-[10px] border border-soot-950/8 bg-paper p-3">
          <EquipmentDrawing id={item.drawing} cap={cap} />
        </div>

        <div className="flex min-w-0 flex-col">
          <h3 className="card-rise font-display text-[clamp(1.6rem,1.3rem+1.2vw,2.5rem)] leading-[0.95] font-extrabold text-soot-950 uppercase">
            {item.name}
          </h3>
          <p className="card-rise label-mono mt-2 text-stone">{item.agent}</p>

          {cap && (
            <div className="card-rise mt-5 flex items-end gap-4">
              <span className="cap-figure font-mono text-[clamp(2.4rem,2rem+1.6vw,3.6rem)] leading-none font-bold tracking-tight text-soot-950 nums">
                {cap.replace(" ", " ")}
              </span>
              <span className="label-mono pb-1.5 text-stone">{item.capacities && item.capacities.length > 1 ? "Capacity" : "Size"}</span>
            </div>
          )}
          {item.capacities && item.capacities.length > 1 && (
            <div className="card-rise mt-3 flex flex-wrap gap-1.5" role="radiogroup" aria-label="Capacity">
              {item.capacities.map((c) => (
                <button
                  key={c}
                  type="button"
                  role="radio"
                  aria-checked={c === cap}
                  onClick={() => setCap(c)}
                  className={cn(
                    "h-11 min-w-12 rounded-full border px-3 font-mono text-[13px] font-semibold transition-colors duration-200 nums",
                    c === cap ? "border-soot-950 bg-soot-950 text-white" : "border-soot-950/18 text-soot-900 hover:border-soot-950/50",
                  )}
                >
                  {c}
                </button>
              ))}
            </div>
          )}

          {item.classes && (
            <div className="card-rise mt-5">
              <p className="label-mono text-stone">Fire classes</p>
              <ul className="mt-2 flex gap-1.5">
                {item.classes.map((c) => (
                  <li key={c} className="flex items-center gap-1 rounded-sign border border-soot-950/15 py-1 pr-2 pl-1">
                    <span className="grid size-7 place-items-center rounded-[4px] bg-soot-950 text-white">
                      <Pictogram name={`class-${c}`} className="size-5" />
                    </span>
                    <span className="font-display text-[18px] leading-none font-extrabold text-soot-950">{c}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <dl className="card-rise mt-5 grid grid-cols-3 gap-3 border-t border-soot-950/10 pt-4">
            {item.specs.map((sp) => (
              <div key={sp.k} className="min-w-0">
                <dt className="label-mono text-stone">{sp.k}</dt>
                <dd className="mt-1 text-[14px] leading-snug font-semibold text-soot-900">{sp.v}</dd>
              </div>
            ))}
          </dl>

          {item.pass && (
            <div className="card-rise mt-5 border-t border-soot-950/10 pt-4">
              <p className="label-mono text-stone">How to use</p>
              <ol className="mt-2 grid grid-cols-4 gap-1.5">
                {pass.map((st) => (
                  <li key={st.id} className="flex flex-col items-center gap-1 rounded-sign bg-paper-2 px-1 py-2 text-center">
                    <Pictogram name={`pass-${st.id}` as "pass-pull"} className="size-7 text-soot-900" />
                    <span className="font-display text-[15px] leading-none font-extrabold text-soot-950 uppercase">{st.word}</span>
                  </li>
                ))}
              </ol>
            </div>
          )}

          <a
            href={whatsappUrl(quoteMessage(item.quoteName, item.capacities && item.capacities.length > 1 ? cap : undefined))}
            target="_blank"
            rel="noopener noreferrer"
            className="card-rise group mt-6 inline-flex h-13 items-center justify-center gap-2 self-start rounded-full bg-red px-6 font-display text-[20px] leading-none font-extrabold tracking-[0.02em] text-white uppercase transition-transform duration-200 active:scale-[0.97]"
          >
            Get a quote
            <ArrowUpRight weight="bold" className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
          </a>
        </div>
      </div>
    </div>
  );
}

export function Equipment() {
  const [id, setId] = useState(equipment[0].id);
  const tabs = useRef<Record<string, HTMLButtonElement | null>>({});
  const item = equipment.find((e) => e.id === id)!;

  const onKey = (e: KeyboardEvent<HTMLButtonElement>) => {
    const ids = equipment.map((x) => x.id);
    const i = ids.indexOf(id);
    let next: number | null = null;
    if (e.key === "ArrowDown") next = (i + 1) % ids.length;
    if (e.key === "ArrowUp") next = (i - 1 + ids.length) % ids.length;
    if (e.key === "Home") next = 0;
    if (e.key === "End") next = ids.length - 1;
    if (next === null) return;
    e.preventDefault();
    setId(ids[next]);
    tabs.current[ids[next]]?.focus();
  };

  return (
    <section id="equipment" data-nav-theme="light" aria-labelledby="equipment-title" className="relative bg-paper-2">
      <div className="mx-auto max-w-[1440px] px-5 py-[clamp(80px,10vw,176px)] sm:px-8 lg:px-10">
        <div className="grid grid-cols-12 gap-x-6 gap-y-6">
          <SplitReveal id="equipment-title" className="col-span-12 font-display text-display-l font-extrabold text-soot-950 uppercase lg:col-span-7">
            Equipment we supply
          </SplitReveal>
          <p className="col-span-12 self-end text-body-l text-charcoal lg:col-span-4 lg:col-start-9">
            Pick an item to see its label. Prices change with stock and quantity, so ask us on WhatsApp.
          </p>
        </div>

        {/* Desktop: sticky index + one label card that swaps */}
        <div className="mt-16 hidden grid-cols-12 gap-x-6 lg:grid">
          <div className="col-span-5" role="tablist" aria-label="Equipment" aria-orientation="vertical">
            {groups.map((g) => (
              <div key={g} className="mb-8 last:mb-0">
                <p className="label-mono mb-2 text-stone">{g}</p>
                <ul className="border-t border-soot-950/12">
                  {equipment
                    .filter((e) => e.group === g)
                    .map((e) => {
                      const on = e.id === id;
                      return (
                        <li key={e.id} className="border-b border-soot-950/12">
                          <button
                            ref={(n) => {
                              tabs.current[e.id] = n;
                            }}
                            role="tab"
                            aria-selected={on}
                            aria-controls="equipment-card"
                            tabIndex={on ? 0 : -1}
                            onClick={() => setId(e.id)}
                            onKeyDown={onKey}
                            className="group flex w-full items-center gap-4 py-4 text-left"
                          >
                            <span
                              aria-hidden="true"
                              className={cn(
                                "h-[2px] w-6 origin-left bg-red transition-transform duration-500 ease-out-expo",
                                on ? "scale-x-100" : "scale-x-0 group-hover:scale-x-50",
                              )}
                            />
                            <span
                              className={cn(
                                "font-display text-[clamp(1.4rem,1.1rem+0.8vw,2rem)] leading-none font-extrabold uppercase transition-colors duration-200",
                                on ? "text-soot-950" : "text-soot-950/45 group-hover:text-soot-950/80",
                              )}
                            >
                              {e.name}
                            </span>
                            <span className="label-mono ml-auto hidden text-stone xl:inline">{e.agent.split(" · ")[0]}</span>
                          </button>
                        </li>
                      );
                    })}
                </ul>
              </div>
            ))}
          </div>
          <div className="col-span-7">
            <div id="equipment-card" role="tabpanel" aria-label={item.name} className="sticky top-28">
              <LabelCard key={item.id} item={item} animateKey={item.id} />
            </div>
          </div>
        </div>

        {/* Mobile & tablet: snap cards */}
        <div className="-mx-5 mt-10 lg:hidden sm:-mx-8">
          <div className="flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-4 [scrollbar-width:none] sm:px-8 [&::-webkit-scrollbar]:hidden" aria-label="Equipment cards">
            {equipment.map((e) => (
              <LabelCard key={e.id} item={e} compact />
            ))}
          </div>
          <p className="label-mono mt-3 px-5 text-stone sm:px-8">Swipe for more · {equipment.length} items</p>
        </div>

        <p className="mt-10 max-w-[44rem] text-small text-stone">
          Fire classes shown follow IS 2190 and IS 15683 guidance. A site survey decides the right mix for your building.
        </p>
      </div>
    </section>
  );
}

export { EXT_CAPS };
