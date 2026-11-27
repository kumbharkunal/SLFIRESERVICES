"use client";

import { emberState } from "@/components/fx/ember-state";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { mq } from "@/lib/motion";

/**
 * Hero scroll-out: embers cool, the copy lifts away, the gauge settles back.
 * (The heat rim below the hero animates from its own section, after that section hydrates.)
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

    });
  });
  return null;
}
