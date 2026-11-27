import type { CSSProperties, ReactNode } from "react";

/**
 * Wraps a below-the-fold section in `content-visibility: auto` (globals.css → .cv-defer), so the re-layouts
 * that happen while the page loads (HTML streaming in, each web font swapping in) only touch the hero.
 * `m` / `d` are the section's measured heights on phones and desktops, used as placeholders until it renders.
 * SmoothScroll renders every deferred section once the page is idle, then re-measures ScrollTrigger.
 */
export function Defer({ children, m, d }: { children: ReactNode; m: number; d: number }) {
  return (
    <div className="cv-defer" style={{ "--cis-m": `${m}px`, "--cis-d": `${d}px` } as CSSProperties}>
      {children}
    </div>
  );
}
