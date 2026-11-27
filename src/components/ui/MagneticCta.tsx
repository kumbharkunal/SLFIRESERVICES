"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { cn } from "@/lib/cn";
import { gsap } from "@/lib/gsap";

/**
 * Primary CTA: red sign-style button with a WhatsApp disc and a safety-pin that "pulls" on hover.
 * Magnetic on fine pointers only; tactile press everywhere.
 */
export function MagneticCta({
  href,
  children,
  className,
  external = true,
}: {
  href: string;
  children: ReactNode;
  className?: string;
  external?: boolean;
}) {
  const el = useRef<HTMLAnchorElement>(null);
  useEffect(() => {
    const a = el.current;
    if (!a) return;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduce) return;
    const x = gsap.quickTo(a, "x", { duration: 0.5, ease: "power3.out" });
    const y = gsap.quickTo(a, "y", { duration: 0.5, ease: "power3.out" });
    const move = (e: PointerEvent) => {
      const r = a.getBoundingClientRect();
      x(((e.clientX - (r.left + r.width / 2)) / r.width) * 10);
      y(((e.clientY - (r.top + r.height / 2)) / r.height) * 8);
    };
    const leave = () => {
      x(0);
      y(0);
    };
    a.addEventListener("pointermove", move);
    a.addEventListener("pointerleave", leave);
    return () => {
      a.removeEventListener("pointermove", move);
      a.removeEventListener("pointerleave", leave);
    };
  }, []);

  return (
    <a
      ref={el}
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={cn(
        "group relative inline-flex h-[60px] w-full items-center gap-3 rounded-full bg-red pr-5 pl-2 text-white sm:w-auto",
        "shadow-[0_14px_34px_rgb(230_65_6/0.32),inset_0_1px_0_rgb(255_255_255/0.22)]",
        "transition-[scale,box-shadow] duration-200 active:scale-[0.97]",
        className,
      )}
    >
      <span className="grid size-11 shrink-0 place-items-center rounded-full bg-white">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/icons/social/whatsapp.svg" alt="" width={24} height={24} className="size-6" />
      </span>
      <span className="font-display text-[21px] leading-none font-extrabold tracking-[0.02em] uppercase">{children}</span>
      {/* safety pin: the ring + pin slide out on hover */}
      <span aria-hidden="true" className="relative ml-1 hidden h-4 w-9 items-center sm:flex">
        <span className="absolute left-0 size-3.5 rounded-full border-2 border-white/90 transition-transform duration-300 ease-out-expo group-hover:translate-x-2" />
        <span className="absolute left-3 h-[2px] w-5 origin-left rounded-full bg-white/90 transition-transform duration-300 ease-out-expo group-hover:translate-x-2 group-hover:scale-x-125" />
      </span>
    </a>
  );
}
