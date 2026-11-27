"use client";

import { useRef, type ElementType, type ReactNode } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { SplitText } from "@/lib/gsap-text";
import { mq } from "@/lib/motion";

/**
 * Heading reveal: lines rise out of SplitText masks once, when the heading enters.
 * Splits after fonts load and re-splits on resize (autoSplit); never re-plays after it has run.
 * Reduced motion: a short fade.
 */
export function SplitReveal({
  as: Tag = "h2",
  children,
  className,
  id,
  start = "top 86%",
}: {
  as?: ElementType;
  children: ReactNode;
  className?: string;
  id?: string;
  start?: string;
}) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const mm = gsap.matchMedia();
      mm.add(mq.reduce, () => {
        gsap.from(el, { opacity: 0, duration: 0.4, ease: "none", scrollTrigger: { trigger: el, start, once: true } });
      });
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        let played = false;
        const split = SplitText.create(el, {
          type: "lines",
          mask: "lines",
          autoSplit: true,
          linesClass: "split-line",
          onSplit(self) {
            if (played) return;
            return gsap.from(self.lines, {
              yPercent: 108,
              duration: 1.05,
              stagger: 0.075,
              ease: "slOut",
              scrollTrigger: { trigger: el, start, once: true, onEnter: () => (played = true) },
            });
          },
        });
        return () => split.revert();
      });
    },
    { scope: ref },
  );

  return (
    <Tag ref={ref} id={id} className={className}>
      {children}
    </Tag>
  );
}
