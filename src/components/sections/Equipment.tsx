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
import { loadSvgPlugins, useLoaded } from "@/lib/gsap-load";
import { useNear } from "@/lib/use-near";

const groups = ["Extinguishers", "Alarm panels", "Hydrant & pump"] as const;
const reduced = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function useCap(item: EquipmentItem) {
  const [cap, setCap] = useState(item.capacities?.includes("4 kg") ? "4 kg" : item.capacities?.[0]);
  return [cap, setCap] as const;
}

/** An extinguisher-style label: capacity, agent, classes, specs, P.A.S.S., quote. */
function LabelCard({
  item,
  compact = false,
  animateKey,
  deferToScroll = false,
}: {
  item: EquipmentItem;
  compact?: boolean;
  animateKey?: string;
  deferToScroll?: boolean;
}) {
  const [cap, setCap] = useCap(item);
  const card = useRef<HTMLDivElement>(null);
  const nearIO = useNear(card);
  // Swapped-in cards animate at once; only the first card waits for the section.
  const near = useLoaded(!deferToScroll || nearIO, loadSvgPlugins);
  const prevCap = useRef(cap);

  // Morph the cylinder between capacities.
  useLayoutEffect(() => {
    const from = prevCap.current;
    prevCap.current = cap;
    if (!card.current || !near || item.drawing !== "extinguisher" || !from || !cap || from === cap || reduced()) return;
    const q = gsap.utils.selector(card.current);
    const d = { duration: 0.7, ease: "slInOut" };
    gsap.from(q(".ext-body, .ext-body-line"), { morphSVG: extBody(from), ...d });
    gsap.from(q(".ext-band"), { morphSVG: extBand(from), ...d });
    gsap.from(q(".ext-hose"), { morphSVG: extHose(from), ...d });
    gsap.fromTo(q(".ext-head"), { attr: { transform: `translate(0 ${extHeadY(from)})` } }, { attr: { transform: `translate(0 ${extHeadY(cap)})` }, ...d });
    gsap.from(q(".cap-figure"), { yPercent: 40, opacity: 0, duration: 0.45, ease: "slOut" });
  }, [cap, item.drawing, near]);

  // New item on the desktop card: drawing draws on, fills fade in, copy rises.
  useGSAP(
    () => {
      if (!animateKey || !card.current || !near || reduced()) return;
      const q = gsap.utils.selector(card.current);
      // The first card waits for the section to scroll in; later swaps play at once.
      const tl = gsap.timeline(deferToScroll ? { scrollTrigger: { trigger: card.current, start: "top 82%", once: true } } : {});
      tl.from(q("[data-draw]"), { drawSVG: 0, duration: 1, stagger: 0.02, ease: "slInOut" })
        .from(q("[data-fill]"), { opacity: 0, duration: 0.6, ease: "none" }, 0.35)
        .from(q(".card-rise"), { y: 14, opacity: 0, duration: 0.6, stagger: 0.05, ease: "slOut" }, 0.05);
    },
    { dependencies: [animateKey, near], scope: card, revertOnUpdate: true },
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
      <div className="powder-coat flex items-center justify-between bg-red px-4 py-2.5 text-soot-950">
        <span className="label-mono">SL Fire Service · {item.group}</span>
        <span className="label-mono hidden sm:inline">Supply · install</span>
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
                  // hover: a "pressure" fill sweeps in from the left and the chip lifts; the selected chip lifts too
                  className={cn(
                    "relative isolate h-11 min-w-12 overflow-hidden rounded-full border px-3 font-mono text-[13px] font-semibold transition-[color,background-color,border-color,translate] duration-300 ease-out-expo nums hover:-translate-y-0.5 active:translate-y-0",
                    "before:absolute before:inset-0 before:-z-10 before:origin-left before:scale-x-0 before:bg-amber/25 before:transition-transform before:duration-500 before:ease-out-expo",
                    c === cap ? "border-soot-950 bg-soot-950 text-white" : "border-soot-950/18 text-soot-900 hover:border-soot-950/50 hover:before:scale-x-100",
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
  const [id, setItem] = useState(equipment[0].id);
  // The first card waits for the section to scroll in; once the visitor picks another item, cards play at once.
  const [picked, setPicked] = useState(false);
  const setId = (next: string) => {
    setPicked(true);
    setItem(next);
  };
  const tabs = useRef<Record<string, HTMLButtonElement | null>>({});
  const touch = useRef<{ x: number; y: number } | null>(null);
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

        {/* One label card for every breakpoint. Desktop: grouped index (one tablist per group).
            Mobile & tablet: a chip row above the card, and swipe on the card. */}
        <div className="mt-10 grid grid-cols-12 gap-x-6 gap-y-6 lg:mt-16">
          <div className="col-span-12 hidden lg:col-span-5 lg:block">
            {groups.map((g, gi) => (
              <div key={g} className="mb-8 last:mb-0">
                <p id={`equip-group-${gi}`} className="label-mono mb-2 text-stone">
                  {g}
                </p>
                <div role="tablist" aria-labelledby={`equip-group-${gi}`} aria-orientation="vertical" className="border-t border-soot-950/12">
                  {equipment
                    .filter((e) => e.group === g)
                    .map((e) => {
                      const on = e.id === id;
                      return (
                        <button
                          key={e.id}
                          ref={(n) => {
                            tabs.current[e.id] = n;
                          }}
                          role="tab"
                          id={`equip-tab-${e.id}`}
                          aria-selected={on}
                          aria-controls="equipment-card"
                          tabIndex={on ? 0 : -1}
                          onClick={() => setId(e.id)}
                          onKeyDown={onKey}
                          className="group flex w-full items-center gap-4 border-b border-soot-950/12 py-4 text-left"
                        >
                          <span
                            aria-hidden="true"
                            className={cn(
                              "h-[2px] w-6 origin-left bg-red transition-transform duration-500 ease-out-expo",
                              on ? "scale-x-100 group-hover:scale-x-125" : "scale-x-0 group-hover:scale-x-75",
                            )}
                          />
                          <span
                            className={cn(
                              "font-display text-[clamp(1.4rem,1.1rem+0.8vw,2rem)] leading-none font-extrabold uppercase transition-[color,translate] duration-500 ease-out-expo group-hover:translate-x-1.5",
                              on ? "text-soot-950" : "text-stone group-hover:text-soot-900",
                            )}
                          >
                            {e.name}
                          </span>
                          <span className="label-mono ml-auto hidden text-stone xl:inline">{e.agent.split(" · ")[0]}</span>
                        </button>
                      );
                    })}
                </div>
              </div>
            ))}
          </div>

          <div className="col-span-12 lg:hidden">
            <div
              role="tablist"
              aria-label="Equipment"
              className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] sm:-mx-8 sm:px-8 [&::-webkit-scrollbar]:hidden"
            >
              {equipment.map((e) => {
                const on = e.id === id;
                return (
                  <button
                    key={e.id}
                    role="tab"
                    aria-selected={on}
                    aria-controls="equipment-card"
                    tabIndex={on ? 0 : -1}
                    onClick={(ev) => {
                      setId(e.id);
                      ev.currentTarget.scrollIntoView({ inline: "center", block: "nearest", behavior: "smooth" });
                    }}
                    onKeyDown={(ev) => {
                      if (ev.key !== "ArrowRight" && ev.key !== "ArrowLeft") return;
                      ev.preventDefault();
                      const ids = equipment.map((x) => x.id);
                      const i = ids.indexOf(id);
                      const next = ids[(i + (ev.key === "ArrowRight" ? 1 : -1) + ids.length) % ids.length];
                      setId(next);
                      (ev.currentTarget.parentElement?.querySelector(`[aria-controls][data-id="${next}"]`) as HTMLElement | null)?.focus();
                    }}
                    data-id={e.id}
                    className={cn(
                      "h-11 shrink-0 rounded-full border px-4 text-[15px] font-semibold whitespace-nowrap transition-[color,background-color,border-color,translate] duration-300 ease-out-expo hover:-translate-y-0.5 active:translate-y-0",
                      on ? "border-soot-950 bg-soot-950 text-white" : "border-soot-950/18 text-soot-900 hover:border-soot-950/50",
                    )}
                  >
                    {e.name}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="col-span-12 lg:col-span-7">
            <div
              id="equipment-card"
              role="tabpanel"
              aria-label={item.name}
              className="lg:sticky lg:top-28"
              onTouchStart={(e) => (touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY })}
              onTouchEnd={(e) => {
                if (!touch.current) return;
                const dx = e.changedTouches[0].clientX - touch.current.x;
                const dy = e.changedTouches[0].clientY - touch.current.y;
                touch.current = null;
                if (Math.abs(dx) < 60 || Math.abs(dy) > Math.abs(dx)) return;
                const ids = equipment.map((x) => x.id);
                const i = ids.indexOf(id);
                setId(ids[(i + (dx < 0 ? 1 : -1) + ids.length) % ids.length]);
              }}
            >
              <LabelCard key={item.id} item={item} animateKey={item.id} deferToScroll={!picked} />
              <p className="label-mono mt-3 text-stone lg:hidden">
                {equipment.findIndex((x) => x.id === id) + 1} / {equipment.length} · swipe the card for the next item
              </p>
            </div>
          </div>
        </div>

        <p className="mt-10 max-w-[44rem] text-small text-stone">
          Fire classes shown follow IS 2190 and IS 15683 guidance. A site survey decides the right mix for your building.
        </p>
      </div>
    </section>
  );
}

export { EXT_CAPS };
