"use client";

import { useEffect, useRef, type ElementType, type ReactNode } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { loadTextPlugins } from "@/lib/gsap-load";
import { mq } from "@/lib/motion";

type SplitTextType = typeof import("gsap/SplitText").SplitText;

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
  const { contextSafe } = useGSAP({ scope: ref });

  // Split only when the heading is about a viewport away (SplitText measures layout — keep it off the load path).
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const init = contextSafe((SplitText: SplitTextType) => setupSplit(el, SplitText, start));
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        io.disconnect();
        loadTextPlugins().then(({ SplitText }) => init(SplitText));
      },
      { rootMargin: "100% 0px 100% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [contextSafe, start]);

  return (
    <Tag ref={ref} id={id} className={className}>
      {children}
    </Tag>
  );
}

function setupSplit(el: HTMLElement, SplitText: SplitTextType, start: string) {
  const mm = gsap.matchMedia();
  mm.add(mq.reduce, () => {
    gsap.from(el, { opacity: 0, duration: 0.4, ease: "none", scrollTrigger: { trigger: el, start, once: true } });
  });
  mm.add("(prefers-reduced-motion: no-preference)", () => {
    let played = false;
    let tween: gsap.core.Tween | undefined;
    const before = el.offsetHeight;
    const split = SplitText.create(el, {
      type: "lines",
      mask: "lines",
      autoSplit: true,
      linesClass: "split-line",
      onSplit(self) {
        if (played) return;
        tween = gsap.from(self.lines, {
          yPercent: 108,
          duration: 1.05,
          stagger: 0.075,
          ease: "slOut",
          scrollTrigger: { trigger: el, start, once: true, onEnter: () => (played = true) },
        });
        return tween;
      },
    });
    // Splitting must never re-wrap a heading: at a width where the text sits right on a line-break boundary,
    // the split words can wrap one line more, which moves everything below (and every anchor target). Keep
    // that heading as plain text instead.
    if (Math.abs(el.offsetHeight - before) > 1) {
      tween?.scrollTrigger?.kill();
      tween?.kill();
      split.revert();
      return;
    }
    return () => split.revert();
  });
}
