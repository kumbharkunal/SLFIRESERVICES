"use client";

import { emberState } from "@/components/fx/ember-state";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { mq } from "@/lib/motion";

/**
 * Hero scroll-out: embers cool, the copy lifts away, the gauge settles back — and the next section's
 * gradient rim (the light source between heat and safe) brightens as it crosses.
 */
export function HeroScroll() {
  useGSAP(() => {
    const hero = document.getElementById("top");
    if (!hero) return;
    const mm = gsap.matchMedia();

    // Embers cool on every device (the canvas itself is skipped under reduced motion).
    ScrollTrigger.create({
      trigger: hero,
      start: "top top",
      end: "bottom top",
      onUpdate: (self) => {
        emberState.cool = gsap.parseEase("power1.in")(self.progress);
      },
    });

    mm.add({ desktop: mq.desktop, mobile: mq.mobile }, (ctx) => {
      const { desktop } = ctx.conditions as { desktop: boolean };
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: desktop ? 0.6 : 0.3 },
      });
      tl.to(".hero-copy", { yPercent: desktop ? -14 : -8, opacity: 0.25 }, 0)
        .to(".hero-gauge", { yPercent: desktop ? 10 : 4, rotation: desktop ? -8 : -4, scale: 0.94 }, 0)
        .to(".hero-glow", { opacity: 0.35 }, 0);

      const rim = document.querySelector(".heat-rim");
      if (rim) {
        gsap.fromTo(
          rim,
          { opacity: 0.25, scaleX: 0.55 },
          {
            opacity: 1,
            scaleX: 1,
            ease: "none",
            scrollTrigger: { trigger: rim, start: "top bottom", end: "top 35%", scrub: true },
          },
        );
      }
    });
  });
  return null;
}
