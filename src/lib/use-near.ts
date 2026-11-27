"use client";

import { useEffect, useState, type RefObject } from "react";

/**
 * Becomes true (once) when the element comes within `margin` of the viewport.
 * Used to keep animation setup (SplitText, DrawSVG measuring, timelines) off the page-load path.
 */
export function useNear(ref: RefObject<Element | null>, margin = "100% 0px 100% 0px") {
  const [near, setNear] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || near) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        io.disconnect();
        setNear(true);
      },
      { rootMargin: margin },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [ref, margin, near]);
  return near;
}
