"use client";

import type { ReactNode } from "react";
import { Nav } from "./Nav";
import { CursorGlow, IntroFlag, ProgressLine, WhatsAppFab } from "./ShellFx";
import { SmoothScroll } from "./SmoothScroll";

export function Shell({ children }: { children: ReactNode }) {
  return (
    <SmoothScroll>
      <a
        href="#main"
        className="sr-only z-[70] rounded-full bg-amber px-4 py-2 font-semibold text-soot-950 focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Skip to content
      </a>
      <ProgressLine />
      <Nav />
      <CursorGlow />
      {children}
      <WhatsAppFab />
      <IntroFlag />
    </SmoothScroll>
  );
}
