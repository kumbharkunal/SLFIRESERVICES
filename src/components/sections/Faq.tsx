"use client";

import { ArrowUpRight } from "@phosphor-icons/react/ssr";
import { LayoutGroup, LazyMotion, m } from "motion/react";
import { useState } from "react";
import { SplitReveal } from "@/components/motion/SplitReveal";
import { faqs } from "@/content/faq";
import { whatsappUrl } from "@/content/site";
import { cn } from "@/lib/cn";

const loadFeatures = () => import("@/lib/motion-features").then((mod) => mod.default);

/** Accordion: the open item's content reveals with clip-path; items below glide into place (Motion layout). */
export function Faq() {
  const [open, setOpen] = useState<string | null>(faqs[0].id);
  return (
    <section id="faq" data-nav-theme="light" aria-labelledby="faq-title" className="relative bg-paper">
      <div className="mx-auto grid max-w-[1440px] grid-cols-12 gap-x-6 gap-y-10 px-5 py-[clamp(80px,10vw,176px)] sm:px-8 lg:px-10">
        <div className="col-span-12 lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <SplitReveal id="faq-title" className="font-display text-display-l font-extrabold text-soot-950 uppercase">
              Questions we get
            </SplitReveal>
            <p className="mt-5 max-w-[24rem] text-body text-charcoal">General guidance based on the Indian codes. Your site may need more.</p>
            <a
              href={whatsappUrl("Hi SL Fire Service, I have a question about my building's fire safety.")}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-7 inline-flex h-12 items-center gap-2 rounded-full border border-soot-950/20 px-5 text-[16px] font-semibold text-soot-950 transition-colors duration-200 hover:border-soot-950/50"
            >
              Still unsure? WhatsApp us
              <ArrowUpRight weight="bold" className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
            </a>
          </div>
        </div>

        <div className="col-span-12 lg:col-span-8">
          <LazyMotion features={loadFeatures} strict>
            <LayoutGroup>
              <ul className="border-t border-soot-950/15">
                {faqs.map((f) => {
                  const isOpen = open === f.id;
                  return (
                    <m.li key={f.id} layout="position" transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }} className="border-b border-soot-950/15">
                      <h3>
                        <button
                          type="button"
                          id={`faq-q-${f.id}`}
                          aria-expanded={isOpen}
                          aria-controls={`faq-a-${f.id}`}
                          onClick={() => setOpen(isOpen ? null : f.id)}
                          className="group flex w-full items-center gap-6 py-6 text-left"
                        >
                          <span className="flex-1 font-display text-[clamp(1.35rem,1.15rem+0.8vw,2rem)] leading-[1.02] font-extrabold text-soot-950 uppercase transition-colors duration-200 group-hover:text-red-700">
                            {f.q}
                          </span>
                          <span
                            aria-hidden="true"
                            className={cn(
                              "relative grid size-10 shrink-0 place-items-center rounded-full border transition-[background-color,border-color] duration-300",
                              isOpen ? "border-red bg-red text-white" : "border-soot-950/20 text-soot-950",
                            )}
                          >
                            <span className="absolute h-[2px] w-3.5 rounded-full bg-current" />
                            <span className={cn("absolute h-3.5 w-[2px] rounded-full bg-current transition-transform duration-300 ease-out-expo", isOpen && "scale-y-0")} />
                          </span>
                        </button>
                      </h3>
                      <div id={`faq-a-${f.id}`} role="region" aria-labelledby={`faq-q-${f.id}`} hidden={!isOpen}>
                        {isOpen && (
                          <div className="note-in max-w-[46rem] space-y-3 pb-7 text-[17px] leading-relaxed text-charcoal">
                            {f.a.map((para) => (
                              <p key={para}>{para}</p>
                            ))}
                          </div>
                        )}
                      </div>
                    </m.li>
                  );
                })}
              </ul>
            </LayoutGroup>
          </LazyMotion>
          <p className="label-mono mt-6 text-stone">Sources: IS 2190, IS 15683, NBC 2016 Part 4, KSFES. In a fire, call 101 or 112 first.</p>
        </div>
      </div>
    </section>
  );
}
