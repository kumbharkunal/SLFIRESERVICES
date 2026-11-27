"use client";

import { useRef, useState } from "react";
import { Pictogram, type PictogramName } from "@/components/brand/Pictogram";
import { Choreo } from "@/components/motion/Choreo";
import { SplitReveal } from "@/components/motion/SplitReveal";
import { sectors } from "@/content/site";
import { cn } from "@/lib/cn";
import { gsap } from "@/lib/gsap";

/** "Who we protect" as a lobby directory board. Segments only — never client names. */
export function Sectors() {
  const [open, setOpen] = useState<string | null>(null);
  const marker = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLUListElement>(null);

  const moveMarker = (row: HTMLElement | null) => {
    const m = marker.current;
    const ul = list.current;
    if (!m || !ul || !row) return;
    const top = ul.offsetTop + row.offsetTop + row.offsetHeight / 2 - m.offsetHeight / 2;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    gsap.to(m, { y: top, opacity: 1, duration: reduce ? 0 : 0.45, ease: "slOut", overwrite: true });
  };

  return (
    <section
      id="sectors"
      data-nav-theme="dark"
      data-surface="dark"
      aria-labelledby="sectors-title"
      className="relative isolate overflow-hidden bg-soot-950 text-white"
    >
      <div className="mx-auto max-w-[1440px] px-5 py-[clamp(80px,10vw,176px)] sm:px-8 lg:px-10">
        <div className="grid grid-cols-12 gap-x-6 gap-y-6">
          <SplitReveal id="sectors-title" className="col-span-12 font-display text-display-l font-extrabold uppercase lg:col-span-6">
            Who we protect
          </SplitReveal>
          <p className="col-span-12 self-end text-body-l text-white/75 lg:col-span-4 lg:col-start-9">
            Bengaluru buildings we work in, and the kit they usually need. Every site still gets its own survey.
          </p>
        </div>

        <Choreo>
          <div className="relative mt-14 overflow-hidden rounded-card border border-white/10 bg-[#0E0B09] lg:mt-20">
            {/* board header */}
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-3 sm:px-7">
              <span className="label-mono text-amber">Directory</span>
              <span className="label-mono text-white/50">Usually needs</span>
            </div>
            <div
              ref={marker}
              aria-hidden="true"
              className="pointer-events-none absolute top-0 right-3 z-10 hidden items-center gap-2 rounded-full bg-red-700 py-1 pr-3 pl-1.5 opacity-0 sm:right-5 lg:flex"
            >
              <span className="size-2.5 rounded-full bg-white" />
              <span className="label-mono text-white">You are here</span>
            </div>
            <ul ref={list} className="relative" onMouseLeave={() => marker.current && gsap.to(marker.current, { opacity: 0, duration: 0.3 })}>
              {sectors.map((s) => {
                const isOpen = open === s.id;
                return (
                  <li key={s.id} data-reveal="flip" className="border-b border-white/8 last:border-b-0">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onMouseEnter={(e) => moveMarker(e.currentTarget.parentElement)}
                      onFocus={(e) => moveMarker(e.currentTarget.parentElement)}
                      onClick={(e) => {
                        setOpen(isOpen ? null : s.id);
                        moveMarker(e.currentTarget.parentElement);
                      }}
                      className="group grid w-full grid-cols-[auto_1fr_auto] items-center gap-x-4 px-5 py-4 text-left sm:px-7 lg:grid-cols-[auto_minmax(0,1fr)_minmax(0,1.1fr)] lg:py-5"
                    >
                      {/* hover: the board letters step in and the pictogram tips, as the YOU ARE HERE marker slides over */}
                      <Pictogram
                        name={s.id as PictogramName}
                        className="size-8 text-white/60 transition-[color,rotate] duration-500 ease-out-expo group-hover:-rotate-8 group-hover:text-amber lg:size-9"
                      />
                      <span className="font-display text-[clamp(1.6rem,1.2rem+1.6vw,2.9rem)] leading-none font-extrabold uppercase transition-[color,translate] duration-500 ease-out-expo group-hover:translate-x-2 group-hover:text-amber">
                        {s.name}
                      </span>
                      <span className="label-mono hidden pr-40 text-ash lg:block">{s.needs}</span>
                      <span
                        aria-hidden="true"
                        className={cn("grid size-8 place-items-center rounded-full border border-white/20 transition-transform duration-300 lg:hidden", isOpen && "rotate-45")}
                      >
                        <span className="absolute h-[1.5px] w-3 bg-white" />
                        <span className="absolute h-3 w-[1.5px] bg-white" />
                      </span>
                    </button>
                    {isOpen && (
                      <p className="note-in label-mono px-5 pb-4 pl-[4.25rem] text-ash sm:px-7 sm:pl-[4.75rem] lg:hidden">
                        <span className="mr-2 inline-block size-2 rounded-full bg-red align-middle" aria-hidden="true" />
                        {s.needs}
                      </p>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        </Choreo>
      </div>
    </section>
  );
}
