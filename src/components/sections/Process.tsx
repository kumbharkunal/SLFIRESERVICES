"use client";

import { useRef } from "react";
import { SplitReveal } from "@/components/motion/SplitReveal";
import { process as steps } from "@/content/site";
import { gsap, useGSAP } from "@/lib/gsap";
import { mq } from "@/lib/motion";
import { useNear } from "@/lib/use-near";
import { loadSvgPlugins, useLoaded } from "@/lib/gsap-load";

const s = { fill: "none", stroke: "currentColor", strokeWidth: 1.7, strokeLinecap: "round", strokeLinejoin: "round" } as const;

/** One sketch per step, drawn in the tag window (viewBox 0 0 240 160). */
function Sketch({ i }: { i: number }) {
  if (i === 0)
    return (
      <g>
        <path {...s} d="M24 22h192v116H24z" />
        <path {...s} d="M104 22v52M104 98v40M24 78h56M128 78h88" />
        <path {...s} d="M80 78a24 24 0 0 1 24-24M104 98a20 20 0 0 1 20 20" strokeOpacity="0.6" />
        {[
          [56, 46],
          [160, 48],
          [168, 112],
        ].map(([x, y]) => (
          <g key={x}>
            <circle {...s} cx={x} cy={y} r="8" />
            <path {...s} d={`M${x - 12} ${y}h24M${x} ${y - 12}v24`} strokeOpacity="0.6" />
          </g>
        ))}
        <path {...s} d="M24 150h192M24 146v8M216 146v8" strokeOpacity="0.55" />
      </g>
    );
  if (i === 1)
    return (
      <g>
        <path {...s} d="M70 152V10" strokeWidth="4" />
        <path {...s} d="M70 58h22" strokeWidth="3" />
        <circle {...s} cx="100" cy="58" r="9" />
        <path {...s} d="M100 49v-9h8" />
        <rect {...s} x="128" y="36" width="78" height="96" rx="4" />
        <path {...s} d="M167 36v96" strokeOpacity="0.55" />
        <circle {...s} cx="186" cy="74" r="13" />
        <circle {...s} cx="186" cy="74" r="4" />
        <path {...s} d="M60 120h20M60 132h20" strokeOpacity="0.6" />
      </g>
    );
  if (i === 2)
    return (
      <g>
        <path {...s} d="M30 118a52 52 0 0 1 104 0" strokeWidth="2.4" />
        <path {...s} d="M42 98l8 4M82 66v9M122 98l-8 4" strokeOpacity="0.6" />
        <g className="sketch-needle">
          <path {...s} d="M82 118V76" strokeWidth="3" />
        </g>
        <circle cx="82" cy="118" r="5" fill="currentColor" />
        <rect {...s} x="150" y="52" width="66" height="76" rx="4" />
        <rect {...s} x="160" y="62" width="46" height="16" rx="2" />
        <text x="183" y="74" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="8" fontWeight="700" letterSpacing="1" fill="currentColor">
          NORMAL
        </text>
        {[166, 182, 198].map((x) => (
          <circle key={x} {...s} cx={x} cy="104" r="4" />
        ))}
        <path {...s} d="M170 146l8 8 16-16" strokeWidth="2.6" />
      </g>
    );
  return (
    <g>
      <rect {...s} x="44" y="14" width="112" height="140" rx="4" />
      <path {...s} d="M60 40h80M60 56h80M60 72h56" strokeOpacity="0.6" />
      {[92, 108, 124].map((y) => (
        <g key={y}>
          <rect {...s} x="60" y={y - 7} width="9" height="9" rx="1.5" />
          <path {...s} d={`M62 ${y - 2.5}l2.4 2.4 4.4-4.4M78 ${y - 2.5}h56`} />
        </g>
      ))}
      <path {...s} d="M64 144c8-10 14 6 22-3s12-4 18 0" />
      <circle {...s} cx="188" cy="112" r="24" />
      <circle {...s} cx="188" cy="112" r="18" strokeOpacity="0.6" />
      <path {...s} d="M178 112l7 7 13-13" strokeWidth="2.6" />
    </g>
  );
}

function Tag({ withSketches = true }: { withSketches?: boolean }) {
  return (
    <div className="tag-wrap relative mx-auto w-full max-w-[440px]">
      {/* string + pin */}
      <svg viewBox="0 0 200 90" className="mx-auto -mb-2 block w-[46%] text-soot-900" aria-hidden="true">
        <circle cx="100" cy="10" r="6" fill="none" stroke="currentColor" strokeWidth="3" />
        <path d="M100 16C96 40 108 58 100 88" fill="none" stroke="currentColor" strokeWidth="1.6" strokeDasharray="1 0" />
      </svg>
      <div className="tag relative rounded-[18px] bg-amber p-5 pt-9 text-soot-950 shadow-[0_40px_80px_-40px_rgb(42_37_34/0.6)] sm:p-6 sm:pt-10">
        {/* eyelet */}
        <span aria-hidden="true" className="absolute top-3 left-1/2 size-5 -translate-x-1/2 rounded-full border-[3px] border-soot-900/80 bg-paper" />
        <div className="flex items-baseline justify-between border-b-2 border-soot-950 pb-2">
          <span className="font-display text-[22px] leading-none font-extrabold uppercase sm:text-[26px]">Pressure checked</span>
          <span className="label-mono">SL Fire Service</span>
        </div>
        <div className="mt-3 grid grid-cols-2 gap-3">
          <p className="label-mono border-b border-soot-950/40 pb-1">Site</p>
          <p className="label-mono border-b border-soot-950/40 pb-1">Checked by</p>
        </div>
        {/* sketch window */}
        <div className="relative mt-4 aspect-[240/160] overflow-hidden rounded-[10px] bg-paper text-soot-900">
          <div className="dot-grid absolute inset-0" />
          {withSketches && (
            <svg viewBox="0 0 240 160" className="absolute inset-0 h-full w-full" aria-hidden="true">
              {steps.map((st, i) => (
                <g key={st.id} className="sketch" data-i={i}>
                  <Sketch i={i} />
                </g>
              ))}
            </svg>
          )}
        </div>
        {/* punch row */}
        <ol className="mt-4 grid grid-cols-4 gap-2">
          {steps.map((st, i) => (
            <li key={st.id} className="flex flex-col items-center gap-1.5 text-center">
              <span className="relative grid size-9 place-items-center rounded-full border-2 border-soot-950/70">
                <span className="punch absolute inset-[3px] rounded-full bg-paper" data-i={i} />
              </span>
              {/* Phones: Martian's condensed width, so the four stamps keep clear air between them */}
              <span className="label-mono text-[10px] leading-tight tracking-[0.04em] [font-stretch:75%] sm:tracking-[0.08em] sm:[font-stretch:100%]">
                {st.tag}
              </span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

export function Process() {
  const root = useRef<HTMLElement>(null);
  const near = useLoaded(useNear(root, "150% 0px 150% 0px"), loadSvgPlugins);

  useGSAP(
    () => {
      const el = root.current;
      if (!el || !near) return;
      const mm = gsap.matchMedia();
      mm.add({ desktop: mq.desktop, mobile: mq.mobile }, (ctx) => {
        const { desktop } = ctx.conditions as { desktop: boolean };
        const q = gsap.utils.selector(el);
        const copies = q(".step-copy");
        const sketches = q(".sketch");
        const punches = q(".punch");
        gsap.set(copies.slice(1), { opacity: 0, yPercent: 24 });
        gsap.set(sketches.slice(1), { opacity: 0 });
        gsap.set(punches, { scale: 0 });
        gsap.set(q(".sketch-needle"), { svgOrigin: "82 118", rotation: -80 });

        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: q(".process-pin")[0],
            start: "top top",
            end: "bottom bottom",
            scrub: desktop ? 0.6 : 0.3,
          },
        });
        tl.to(q(".tag-wrap"), { rotation: desktop ? 2 : 1.2, duration: 4, ease: "sine.inOut" }, 0);
        steps.forEach((_, i) => {
          const at = i * 1;
          if (i > 0) {
            tl.to(copies[i - 1], { opacity: 0, yPercent: -24, duration: 0.3 }, at)
              .to(sketches[i - 1], { opacity: 0, duration: 0.2 }, at)
              .to(copies[i], { opacity: 1, yPercent: 0, duration: 0.35 }, at + 0.12)
              .set(sketches[i], { opacity: 1 }, at + 0.12);
          }
          if (i === 0) {
            // The first sketch draws as the tag arrives, so the window is never empty at the start of the pin.
            gsap.from(sketches[0].querySelectorAll("path, circle, rect"), {
              drawSVG: 0,
              duration: 1.1,
              stagger: 0.02,
              ease: "slInOut",
              scrollTrigger: { trigger: q(".pin")[0], start: "top 70%", once: true },
            });
          } else tl.from(sketches[i].querySelectorAll("path, circle, rect"), { drawSVG: 0, duration: 0.55, stagger: 0.01 }, at + 0.14);
          tl
            .to(punches[i], { scale: 1, duration: 0.16, ease: "back.out(3)" }, at + 0.62)
            .to(q(".step-progress"), { scaleX: (i + 1) / steps.length, duration: 0.3 }, at + 0.5);
          if (i === 2) tl.to(q(".sketch-needle"), { rotation: 0, duration: 0.35, ease: "slNeedle" }, at + 0.45);
        });
        tl.to({}, { duration: 0.4 });
      });
    },
    { scope: root, dependencies: [near] },
  );

  return (
    <section ref={root} id="process" data-nav-theme="light" aria-labelledby="process-title" className="relative bg-paper">
      {/* Pinned, scrubbed version */}
      {/* The tall container gives the scroll distance; the inner frame is CSS-sticky (a pin with no JS layout work). */}
      <div className="process-pin relative h-[300svh] motion-reduce:hidden lg:h-[360svh]">
        <div className="pin sticky top-0 flex h-svh items-center overflow-hidden">
          <div className="mx-auto grid w-full max-w-[1440px] grid-cols-12 items-center gap-x-6 gap-y-6 px-5 pt-24 pb-10 sm:px-8 lg:px-10 lg:pt-28">
            <div className="col-span-12 lg:order-2 lg:col-span-6 lg:col-start-7">
              <div className="w-[min(78%,340px)] max-lg:mx-auto lg:w-full">
                <Tag />
              </div>
            </div>
            <div className="col-span-12 lg:order-1 lg:col-span-5">
              <SplitReveal id="process-title" className="font-display text-display-m font-extrabold text-soot-950 uppercase">
                How a job runs
              </SplitReveal>
              <div className="mt-3 h-[3px] w-full max-w-[22rem] bg-soot-950/10">
                <div className="step-progress fire-gradient h-full w-full origin-left scale-x-[0.25]" />
              </div>
              <div className="relative mt-6 min-h-[200px] sm:min-h-[220px] lg:mt-10">
                {steps.map((st, i) => (
                  <div key={st.id} className="step-copy absolute inset-x-0 top-0" aria-hidden={false}>
                    <p className="label-mono text-red-700">
                      Step {i + 1} of {steps.length}
                    </p>
                    <h3 className="mt-2 font-display text-display-l leading-[0.9] font-extrabold text-soot-950 uppercase">{st.title}</h3>
                    <p className="mt-4 max-w-[30rem] text-body-l text-charcoal">{st.body}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Reduced motion: four static tag cards */}
      <div className="hidden motion-reduce:block">
        <div className="mx-auto max-w-[1440px] px-5 py-24 sm:px-8 lg:px-10">
          <h2 className="font-display text-display-m font-extrabold text-soot-950 uppercase">How a job runs</h2>
          <ol className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {steps.map((st, i) => (
              <li key={st.id} className="rounded-[18px] bg-amber p-6 text-soot-950">
                <p className="label-mono">
                  Step {i + 1} · {st.tag}
                </p>
                <h3 className="mt-3 font-display text-h3 font-extrabold uppercase">{st.title}</h3>
                <p className="mt-2 text-[16px]">{st.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
