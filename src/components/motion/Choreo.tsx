"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { loadSvgPlugins } from "@/lib/gsap-load";
import { mq } from "@/lib/motion";

/**
 * Section choreography driven by data attributes, so server-rendered markup can opt into motion:
 *   data-reveal="rise | clip | shutter | rule | rule-v | flip | draw | swing | tick | lip | rim"
 *   data-delay="0.2"    (seconds)
 * Elements of the same type entering together are staggered. Every type has a mobile-tuned variant
 * (shorter distances) and a reduced-motion variant (plain fade, or the end state for `tick`).
 */
export function Choreo({ children, className }: { children: ReactNode; className?: string }) {
  const scope = useRef<HTMLDivElement>(null);
  const { contextSafe } = useGSAP({ scope });

  // Set up only when the section is about a viewport away, so the page's load-time work stays small.
  useEffect(() => {
    const root = scope.current;
    if (!root) return;
    const init = contextSafe(() => setup(root));
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        io.disconnect();
        // DrawSVG loads on demand, only for sections that draw lines.
        const needsSvg = !!root.querySelector('[data-reveal="draw"]');
        (needsSvg ? loadSvgPlugins() : Promise.resolve()).then(() => init());
      },
      { rootMargin: "100% 0px 100% 0px" },
    );
    io.observe(root);
    return () => io.disconnect();
  }, [contextSafe]);

  function setup(root: HTMLElement) {
    {
      const all = (type: string) => gsap.utils.toArray<HTMLElement>(`[data-reveal="${type}"]`, root);
      const delay = (el: Element) => Number((el as HTMLElement).dataset.delay ?? 0);
      const mm = gsap.matchMedia();

      mm.add(mq.reduce, () => {
        const els = gsap.utils.toArray<HTMLElement>("[data-reveal]", root);
        els.forEach((el) => {
          if (el.dataset.reveal === "tick") {
            el.classList.add("is-in");
            return;
          }
          gsap.from(el, { opacity: 0, duration: 0.35, ease: "none", scrollTrigger: { trigger: el, start: "top 92%", once: true } });
        });
      });

      mm.add({ desktop: mq.desktop, mobile: mq.mobile }, (ctx) => {
        const { desktop } = ctx.conditions as { desktop: boolean };
        const dist = desktop ? 1 : 0.6;

        const batch = (els: HTMLElement[], from: gsap.TweenVars, to: gsap.TweenVars, start = "top 88%") => {
          if (!els.length) return;
          gsap.set(els, from);
          ScrollTrigger.batch(els, {
            start,
            once: true,
            onEnter: (batchEls) =>
              gsap.to(batchEls, { ...to, stagger: to.stagger ?? 0.06, delay: delay(batchEls[0]), overwrite: true }),
          });
        };

        batch(all("rise"), { y: 26 * dist, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, ease: "slOut" });
        batch(all("clip"), { clipPath: "inset(0% 0% 100% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.05, ease: "slInOut" });
        batch(all("rule"), { scaleX: 0, transformOrigin: "0% 50%" }, { scaleX: 1, duration: 1.1, ease: "slInOut", stagger: 0.08 });
        batch(all("rule-v"), { scaleY: 0, transformOrigin: "50% 0%" }, { scaleY: 1, duration: 0.9, ease: "slInOut", stagger: 0.07 });
        batch(
          all("flip"),
          { rotateX: -88, opacity: 0, transformOrigin: "50% 0%", transformPerspective: 900 },
          { rotateX: 0, opacity: 1, duration: 0.8, ease: "slOut", stagger: 0.045 },
          "top 90%",
        );
        batch(all("swing"), { rotation: -7, transformOrigin: "50% 0%", opacity: 0, y: -12 }, { rotation: 0, opacity: 1, y: 0, duration: 1.15, ease: "back.out(1.7)" });
        batch(all("lip"), { yPercent: 100 }, { yPercent: 0, duration: 1.2, ease: "slOut" }, "top 98%");

        // Shutter: the frame opens from the middle while the image settles from a slight zoom.
        all("shutter").forEach((el) => {
          const img = el.querySelector("img");
          const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: "top 85%", once: true }, delay: delay(el) });
          tl.from(el, { clipPath: "inset(48% 0% 48% 0%)", duration: 1.1, ease: "slInOut" });
          if (img) tl.from(img, { scale: 1.12, duration: 1.5, ease: "slOut" }, 0);
        });

        // Draw: every stroked path inside draws on.
        all("draw").forEach((el) => {
          const paths = el.querySelectorAll("path, line, polyline, circle, rect, ellipse");
          gsap.from(paths, {
            drawSVG: 0,
            duration: 1.4,
            stagger: 0.05,
            ease: "slInOut",
            delay: delay(el),
            scrollTrigger: { trigger: el, start: "top 82%", once: true },
          });
        });

        // Rim: the light source between heat and safe brightens as it crosses the screen (scrubbed).
        all("rim").forEach((el) => {
          gsap.fromTo(
            el,
            { opacity: 0.25, scaleX: 0.55 },
            { opacity: 1, scaleX: 1, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "top 35%", scrub: true } },
          );
        });

        // Tick: CSS handles the motion (e.g. mini gauge needles) once the class lands.
        all("tick").forEach((el) => {
          ScrollTrigger.create({ trigger: el, start: "top 85%", once: true, onEnter: () => el.classList.add("is-in") });
        });
      });
    }
  }

  return (
    <div ref={scope} className={className}>
      {children}
    </div>
  );
}
