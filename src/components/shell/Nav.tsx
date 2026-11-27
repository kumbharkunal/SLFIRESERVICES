"use client";

import { ArrowUpRight, Phone } from "@phosphor-icons/react/ssr";
import { AnimatePresence, LazyMotion, animate, m, useMotionValue, useReducedMotion, useTransform } from "motion/react";
import { useCallback, useEffect, useRef, useState, type MouseEvent } from "react";
import { Logo } from "@/components/brand/Brand";
import { links, nav, phones, telHref, whatsappUrl } from "@/content/site";
import { cn } from "@/lib/cn";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { spring } from "@/lib/motion";
import { useScroll } from "./SmoothScroll";

const loadFeatures = () => import("@/lib/motion-features").then((mod) => mod.default);
type Theme = "dark" | "light";
const PILL_H = 58;

/** Tiny pressure gauge in the pill: the needle kicks with scroll speed and springs back to READY at rest. */
function NavGauge({ needleRef }: { needleRef: React.RefObject<SVGGElement | null> }) {
  return (
    <svg viewBox="0 0 24 24" className="size-[22px] shrink-0" aria-hidden="true">
      <path d="M4.2 17.4a8.2 8.2 0 1 1 15.6 0" fill="none" stroke="currentColor" strokeOpacity="0.32" strokeWidth="2" strokeLinecap="round" />
      <path d="M9 9.9a8.2 8.2 0 0 1 6 0" fill="none" stroke="#F89908" strokeWidth="2.4" strokeLinecap="round" />
      <g ref={needleRef}>
        <path d="M12 17.2V8.4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </g>
      <circle cx="12" cy="17.2" r="1.9" fill="#F89908" />
    </svg>
  );
}

export function Nav() {
  const { scrollTo, lock, unlock } = useScroll();
  const reduce = useReducedMotion();
  const [theme, setTheme] = useState<Theme>("dark");
  const [active, setActive] = useState<string | null>(null);
  const [compact, setCompact] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const pending = useRef<string | null>(null);
  const desktopNeedle = useRef<SVGGElement>(null);
  const mobileNeedle = useRef<SVGGElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const openRef = useRef(open);
  openRef.current = open;

  /* ── Scroll-linked state: theme under the pill, active section, compact, hide-on-fast-scroll, gauge ── */
  useEffect(() => {
    // Theme and active link come from hit-testing what is under the pill / at 45% of the viewport, so they
    // stay right even if streamed sections are re-rendered (no element references to go stale).
    const navIds = nav.map((n) => `#${n.id}`).join(",");
    const outsideHeader = (el: Element) => !el.closest("header");
    const probe = () => {
      const x = window.innerWidth / 2;
      const under = document
        .elementsFromPoint(x, 38)
        .find((el) => outsideHeader(el) && el.closest("[data-nav-theme]"))
        ?.closest<HTMLElement>("[data-nav-theme]");
      if (under) setTheme((under.dataset.navTheme as Theme) ?? "light");
      const mid = document.elementsFromPoint(x, window.innerHeight * 0.45).find(outsideHeader);
      setActive(mid?.closest<HTMLElement>(navIds)?.id ?? null);
    };
    let last = 0;
    let trailing: ReturnType<typeof setTimeout> | undefined;
    const probeSoon = () => {
      const now = performance.now();
      clearTimeout(trailing);
      if (now - last > 90) {
        last = now;
        probe();
      }
      trailing = setTimeout(probe, 120);
    };

    const needles = [desktopNeedle.current, mobileNeedle.current].filter(Boolean) as SVGGElement[];
    gsap.set(needles, { svgOrigin: "12 17.2", rotation: 0 });
    const turn = needles.map((n) => gsap.quickTo(n, "rotation", { duration: 0.45, ease: "power3.out" }));
    let idle: ReturnType<typeof setTimeout> | undefined;

    const st = ScrollTrigger.create({
      start: 0,
      end: "max",
      onUpdate: (self) => {
        const y = self.scroll();
        const v = self.getVelocity();
        setCompact(y > 80);
        if (self.direction === 1 && v > 1100 && y > 520) setHidden(true);
        else if (self.direction === -1 && v < -120) setHidden(false);
        if (y < 120) setHidden(false);
        const angle = gsap.utils.clamp(-72, 72, v / 42);
        turn.forEach((t) => t(angle));
        clearTimeout(idle);
        idle = setTimeout(() => turn.forEach((t) => t(0)), 140);
        probeSoon();
      },
    });
    ScrollTrigger.addEventListener("refresh", probeSoon);
    const raf = requestAnimationFrame(probe);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(idle);
      clearTimeout(trailing);
      ScrollTrigger.removeEventListener("refresh", probeSoon);
      st.kill();
    };
  }, []);

  /* ── Mobile sheet: lock scroll while open, restore with no jump, then run any pending scroll ── */
  useEffect(() => {
    const html = document.documentElement;
    if (open) {
      lock();
      html.dataset.menu = "open";
      return;
    }
    unlock();
    delete html.dataset.menu;
    const target = pending.current;
    pending.current = null;
    if (target) requestAnimationFrame(() => scrollTo(`#${target}`));
  }, [open, lock, unlock, scrollTo]);

  /* Focus trap + Escape + focus return */
  useEffect(() => {
    if (!open) return;
    const root = panel.current;
    if (!root) return;
    const focusables = () =>
      Array.from(root.querySelectorAll<HTMLElement>("a[href], button:not([disabled])")).filter(
        (el) => !el.closest("[inert]") && el.offsetParent !== null,
      );
    // Land on the first menu link (not the logo or the close button).
    const first = root.querySelector<HTMLElement>("#mobile-menu-panel a[href]") ?? focusables()[0];
    first?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        setOpen(false);
        return;
      }
      if (e.key !== "Tab") return;
      const f = focusables();
      if (f.length === 0) return;
      const i = f.indexOf(document.activeElement as HTMLElement);
      if (e.shiftKey && i <= 0) {
        e.preventDefault();
        f[f.length - 1].focus();
      } else if (!e.shiftKey && i === f.length - 1) {
        e.preventDefault();
        f[0].focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      if (root.contains(document.activeElement)) menuButton.current?.focus({ preventScroll: true });
    };
  }, [open]);

  // Close the sheet if the viewport grows into the desktop layout.
  useEffect(() => {
    const mql = window.matchMedia("(min-width: 1024px)");
    const onChange = () => mql.matches && setOpen(false);
    mql.addEventListener("change", onChange);
    return () => mql.removeEventListener("change", onChange);
  }, []);

  /* Sheet morph: one spring-driven progress value → clip-path (blur stays crisp, text never scales). */
  const p = useMotionValue(0);
  useEffect(() => {
    const controls = animate(p, open ? 1 : 0, reduce ? { duration: 0.16, ease: "easeOut" } : spring.menu);
    return () => controls.stop();
  }, [open, p, reduce]);
  const clipPath = useTransform(p, (v) => {
    const bottom = `calc((100% - ${PILL_H}px) * ${Math.max(0, 1 - v).toFixed(4)})`;
    return `inset(0px 0px ${bottom} 0px round ${(29 - 7 * Math.min(1, v)).toFixed(2)}px)`;
  });
  const sheetOpacity = useTransform(p, [0, 0.12], [0, 1]);
  const pillOpacity = useTransform(p, [0, 0.3], [1, 0]);

  const go = useCallback(
    (id: string) => (e: MouseEvent<HTMLAnchorElement>) => {
      e.preventDefault();
      if (openRef.current) {
        pending.current = id;
        setOpen(false);
        return;
      }
      scrollTo(id === "top" ? 0 : `#${id}`, id === "top" ? { offset: 0 } : undefined);
    },
    [scrollTo],
  );

  const quote = whatsappUrl();
  const dark = theme === "dark";

  return (
    <LazyMotion features={loadFeatures} strict>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-50">
        {/* ── Desktop pill ── */}
        <div
          className={cn(
            "mx-auto mt-4 hidden w-[min(1060px,calc(100%-48px))] transition-[translate] duration-500 ease-out-expo lg:block",
            hidden && "-translate-y-[150%]",
          )}
        >
          <nav
            aria-label="Main"
            className={cn(
              "pointer-events-auto flex h-[60px] origin-top items-center gap-2 rounded-full pr-2 pl-2",
              "transition-[background-color,border-color,box-shadow,color,scale] duration-300 ease-out-expo",
              dark ? "glass-dark text-white" : "glass-light text-soot-950",
              compact && "scale-[0.965]",
            )}
          >
            <a href="#top" onClick={go("top")} className="flex items-center gap-2.5 rounded-full py-1 pr-2" aria-label="SL Fire Service, back to top">
              <Logo plate className="w-[128px]" />
              <NavGauge needleRef={desktopNeedle} />
            </a>
            <ul className="mx-auto flex items-center">
              {nav.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={go(item.id)}
                    aria-current={active === item.id ? "location" : undefined}
                    className={cn(
                      "relative block rounded-full px-3.5 py-2 text-[15px] font-semibold transition-colors duration-200",
                      dark ? "text-white/78 hover:text-white" : "text-soot-900/80 hover:text-soot-950",
                      active === item.id && (dark ? "text-white" : "text-soot-950"),
                    )}
                  >
                    {active === item.id && (
                      <m.span
                        layoutId="nav-active"
                        transition={spring.indicator}
                        className={cn("absolute inset-0 rounded-full", dark ? "bg-white/11" : "bg-soot-950/7")}
                      />
                    )}
                    <span className="relative">{item.label}</span>
                  </a>
                </li>
              ))}
            </ul>
            <a
              href={quote}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex h-11 items-center gap-1.5 rounded-full bg-red pr-4 pl-5 font-display text-[20px] leading-none font-extrabold tracking-[0.02em] text-white uppercase transition-transform duration-200 active:scale-[0.97]"
            >
              Get a quote
              <ArrowUpRight weight="bold" className="size-4 transition-transform duration-300 ease-out-expo group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
            </a>
          </nav>
        </div>

        {/* ── Mobile pill → sheet ── */}
        <div className="lg:hidden">
          <AnimatePresence>
            {open && (
              <m.div
                key="backdrop"
                aria-hidden="true"
                className="pointer-events-auto fixed inset-0 bg-soot-950/60"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.22 }}
                onClick={() => setOpen(false)}
              />
            )}
          </AnimatePresence>
          <m.div
            ref={panel}
            className={cn(
              // No CSS transition on `transform`: Motion's drag owns it. The hide uses the separate `translate` property.
              "pointer-events-none fixed inset-x-2.5 top-[max(10px,env(safe-area-inset-top))] transition-[translate] duration-500 ease-out-expo",
              hidden && !open && "-translate-y-[150%]",
            )}
            drag={open ? "y" : false}
            dragConstraints={{ top: 0, bottom: 0 }}
            dragElastic={{ top: 0.35, bottom: 0.06 }}
            dragSnapToOrigin
            onDragEnd={(_, info) => {
              if (info.offset.y < -56 || info.velocity.y < -480) setOpen(false);
            }}
          >
            {/* Closed: a bordered glass pill that follows the section theme. */}
            <m.div
              aria-hidden="true"
              className={cn(
                "absolute inset-x-0 top-0 rounded-full transition-[background-color,border-color,box-shadow] duration-300",
                dark ? "glass-dark" : "glass-light",
              )}
              style={{ height: PILL_H, opacity: pillOpacity }}
            />
            {/* Open: the dark glass sheet grows out of the pill (spring-driven clip-path morph). */}
            <m.div
              aria-hidden="true"
              className={cn("glass-dark absolute inset-0 rounded-[22px]", open ? "pointer-events-auto" : "pointer-events-none")}
              style={{ clipPath, WebkitClipPath: clipPath, opacity: sheetOpacity }}
            />
            <div
              className={cn(
                "pointer-events-auto relative flex items-center gap-2 pr-1.5 pl-2 transition-colors duration-300",
                open || dark ? "text-white" : "text-soot-950",
              )}
              style={{ height: PILL_H }}
            >
              <a href="#top" onClick={go("top")} className="flex items-center gap-2 rounded-full py-1" aria-label="SL Fire Service, back to top">
                <Logo plate className="w-[118px]" />
                <NavGauge needleRef={mobileNeedle} />
              </a>
              <button
                ref={menuButton}
                type="button"
                aria-expanded={open}
                aria-controls="mobile-menu-panel"
                aria-label={open ? "Close menu" : "Open menu"}
                onClick={() => setOpen((v) => !v)}
                className="relative ml-auto grid size-11 place-items-center rounded-full transition-transform duration-150 active:scale-95"
              >
                <span className="sr-only">{open ? "Close menu" : "Menu"}</span>
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute h-[2px] w-[20px] rounded-full bg-current transition-transform duration-300 ease-out-expo",
                    open ? "rotate-45" : "-translate-y-[4px]",
                  )}
                />
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute h-[2px] w-[20px] rounded-full bg-current transition-transform duration-300 ease-out-expo",
                    open ? "-rotate-45" : "translate-y-[4px]",
                  )}
                />
              </button>
            </div>

            <div
              id="mobile-menu-panel"
              inert={!open}
              className={cn("relative px-4 pt-3 pb-4 text-white", open ? "pointer-events-auto" : "pointer-events-none")}
            >
              <nav aria-label="Mobile">
                <ul className="flex flex-col">
                  {nav.map((item, i) => (
                    <m.li
                      key={item.id}
                      initial={false}
                      animate={open ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
                      transition={open ? { delay: reduce ? 0 : 0.06 + i * 0.045, duration: 0.42, ease: [0.16, 1, 0.3, 1] } : { duration: 0.12 }}
                      className="border-b border-white/10"
                    >
                      <a
                        href={`#${item.id}`}
                        onClick={go(item.id)}
                        className="flex items-baseline justify-between py-3.5 font-display text-[clamp(2.1rem,9vw,2.75rem)] leading-none font-extrabold tracking-[-0.005em] uppercase"
                      >
                        {item.label}
                        <span className="label-mono text-ash">{String(i + 1).padStart(2, "0")}</span>
                      </a>
                    </m.li>
                  ))}
                </ul>
              </nav>
              <m.div
                initial={false}
                animate={open ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
                transition={open ? { delay: reduce ? 0 : 0.3, duration: 0.4, ease: [0.16, 1, 0.3, 1] } : { duration: 0.1 }}
                className="mt-5 grid gap-2.5"
              >
                <a
                  href={quote}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-14 items-center justify-center gap-2 rounded-full bg-red font-display text-[21px] font-extrabold tracking-[0.02em] uppercase"
                >
                  Get a quote on WhatsApp
                  <ArrowUpRight weight="bold" className="size-5" aria-hidden />
                </a>
                <div className="grid grid-cols-2 gap-2.5">
                  {phones.map((ph) => (
                    <a
                      key={ph.id}
                      href={telHref(ph.e164)}
                      className="flex h-12 items-center justify-center gap-2 rounded-full border border-white/16 text-[15px] font-semibold nums"
                    >
                      <Phone weight="bold" className="size-4 text-amber" aria-hidden />
                      {ph.display.replace("+91 ", "")}
                    </a>
                  ))}
                </div>
                <a
                  href={links.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-12 items-center justify-center gap-2.5 rounded-full border border-white/16 text-[15px] font-semibold"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/icons/social/instagram.svg" alt="" width={18} height={18} className="size-[18px]" />
                  {links.instagramHandle}
                </a>
              </m.div>
            </div>
          </m.div>
        </div>
      </header>
    </LazyMotion>
  );
}
