import { MiniGauge } from "@/components/brand/Gauge";
import { Choreo } from "@/components/motion/Choreo";
import { SplitReveal } from "@/components/motion/SplitReveal";
import { SlotImage, slotInfo } from "@/components/ui/SlotImage";
import { Gauge } from "@/components/brand/Gauge";
import { business, flags, stats, why } from "@/content/site";

export function Why() {
  return (
    <section id="why" data-nav-theme="light" aria-labelledby="why-title" className="relative bg-paper-2">
      <div className="mx-auto max-w-[1440px] px-5 py-[clamp(80px,10vw,176px)] sm:px-8 lg:px-10">
        <Choreo>
          <div className="grid grid-cols-12 gap-x-6 gap-y-12">
            <div className="col-span-12 lg:col-span-5">
              <div data-reveal="clip" className="overflow-hidden rounded-card bg-soot-950 lg:sticky lg:top-28">
                {slotInfo("why-valve").placeholder ? (
                  <div className="dot-grid-dark relative grid aspect-[4/5] place-items-center overflow-hidden lg:aspect-[2/3]">
                    <div aria-hidden="true" className="absolute inset-0" style={{ background: "radial-gradient(55% 45% at 50% 55%, rgb(248 153 8 / 0.2), rgb(230 65 6 / 0.06) 55%, transparent 75%)" }} />
                    <Gauge idPrefix="why" intro={false} decorative className="relative w-[78%] drop-shadow-[0_30px_60px_rgb(0_0_0/0.55)]" />
                    <span className="label-mono absolute bottom-5 left-5 text-white/55">Every system, pressure checked</span>
                  </div>
                ) : (
                  <SlotImage slot="why-valve" sizes="(min-width: 1024px) 38vw, 100vw" className="aspect-[4/5] lg:aspect-[2/3]" />
                )}
              </div>
            </div>

            <div className="col-span-12 lg:col-span-6 lg:col-start-7">
              <SplitReveal id="why-title" className="font-display text-display-l font-extrabold text-soot-950 uppercase">
                Why SL Fire Service
              </SplitReveal>
              <blockquote className="mt-6 border-l-[3px] border-red pl-5">
                <p className="font-display text-[clamp(1.6rem,1.3rem+1vw,2.3rem)] leading-[1] font-extrabold text-soot-900 uppercase">
                  &ldquo;{business.positioningLine}&rdquo;
                </p>
                <footer className="label-mono mt-2 text-stone">How we describe our work</footer>
              </blockquote>

              <ul className="mt-10 border-t border-soot-950/12">
                {why.map((w) => (
                  <li key={w.title} className="flex items-center gap-4 border-b border-soot-950/12 py-4">
                    <svg data-reveal="draw" viewBox="0 0 28 28" className="size-7 shrink-0 text-red" aria-hidden="true">
                      <rect x="2" y="2" width="24" height="24" rx="5" fill="none" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1.6" />
                      <path d="M7.5 14.5l4.5 4.5 9-10" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    <span className="text-[18px] leading-snug font-semibold text-soot-900">{w.title}</span>
                  </li>
                ))}
              </ul>

              {flags.showClaimedStats && (
                <div className="mt-12 grid grid-cols-2 gap-4">
                  {stats.map((st) => (
                    <div key={st.label} data-reveal="tick" className="rounded-card border border-soot-950/12 bg-paper p-5">
                      <MiniGauge className="w-24 text-soot-900" />
                      <p className="mt-3 font-mono text-[clamp(2.2rem,1.8rem+1.6vw,3.2rem)] leading-none font-bold text-soot-950 nums">
                        {st.value}
                        {st.suffix}
                      </p>
                      <p className="label-mono mt-2 text-stone">{st.label}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </Choreo>
      </div>
    </section>
  );
}
