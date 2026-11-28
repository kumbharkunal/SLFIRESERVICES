"use client";

import { useEffect, useRef } from "react";
import { emberState } from "./ember-state";

/**
 * Controlled embers: a canvas-2D particle field behind the hero.
 * - Pre-rendered glow sprites, additive blending; canvas resolution 1.5× max on desktop, 0.5× on phones.
 * - 110 particles on desktop, 36 on mobile. Paused off-screen and in hidden tabs.
 * - `emberState.cool` (driven by scroll) lowers spawn rate and brightness and turns embers into grey smoke.
 */
type P = { x: number; y: number; vx: number; vy: number; life: number; max: number; size: number; seed: number; smoke: boolean };

export default function Embers() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const mobile = window.matchMedia("(max-width: 1023.98px)").matches;
    const COUNT = mobile ? 36 : 110;
    // Phones draw at half resolution and let the browser scale up: embers are soft glows, so nothing visible is
    // lost, and a quarter of the pixels keeps a throttled phone's scroll at frame rate.
    const dpr = mobile ? 0.5 : Math.min(window.devicePixelRatio || 1, 1.5);

    // Sprites: hot (amber core → red halo) and smoke (soft grey).
    const sprite = (stops: [number, string][]) => {
      const s = document.createElement("canvas");
      s.width = s.height = 64;
      const g = s.getContext("2d")!;
      const grad = g.createRadialGradient(32, 32, 0, 32, 32, 32);
      stops.forEach(([o, c]) => grad.addColorStop(o, c));
      g.fillStyle = grad;
      g.fillRect(0, 0, 64, 64);
      return s;
    };
    const hot = sprite([
      [0, "rgba(255,226,160,1)"],
      [0.18, "rgba(248,153,8,0.95)"],
      [0.45, "rgba(230,65,6,0.35)"],
      [1, "rgba(230,65,6,0)"],
    ]);
    const smoke = sprite([
      [0, "rgba(200,190,182,0.5)"],
      [0.5, "rgba(160,150,142,0.16)"],
      [1, "rgba(140,130,122,0)"],
    ]);

    let w = 0;
    let h = 0;
    const resize = () => {
      const r = canvas.getBoundingClientRect();
      w = r.width;
      h = r.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const spawn = (p: P, initial = false) => {
      // Embers rise mostly from the lower third and drift right, towards the gauge.
      p.x = w * (0.08 + Math.random() * 0.92);
      p.y = initial ? h * (0.35 + Math.random() * 0.75) : h + 10 + Math.random() * 40;
      p.vx = (Math.random() - 0.35) * 0.35;
      p.vy = -(0.35 + Math.random() * 0.95);
      p.max = 260 + Math.random() * 420;
      p.life = initial ? Math.random() * p.max : 0;
      p.size = (mobile ? 5 : 6) + Math.random() * (mobile ? 9 : 13);
      p.seed = Math.random() * 1000;
      p.smoke = false;
    };
    const parts: P[] = Array.from({ length: COUNT }, () => {
      const p = {} as P;
      spawn(p, true);
      return p;
    });

    let raf = 0;
    let running = false;
    let last = performance.now();
    let tick = 0;
    const frame = (now: number) => {
      // Phones update the field at 30 fps: the embers drift slowly, so every other frame reads the same and the
      // page's own scroll frames keep the main thread. Motion stays time-based (dt), so speeds don't change.
      if (mobile && tick++ % 2 === 1) {
        raf = requestAnimationFrame(frame);
        return;
      }
      const dt = Math.min(2.5, (now - last) / 16.67);
      last = now;
      const cool = emberState.cool;
      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = "lighter";
      for (const p of parts) {
        p.life += dt;
        const t = p.life / p.max;
        if (t >= 1 || p.y < -30) {
          // Fewer new embers as the page cools.
          if (Math.random() < 1 - cool * 0.92) spawn(p);
          else {
            p.life = p.max;
            continue;
          }
        }
        const wobble = Math.sin(p.seed + p.life * 0.035) * 0.35;
        p.x += (p.vx + wobble * 0.4) * dt;
        p.y += p.vy * dt * (1 - cool * 0.35);
        if (!p.smoke && cool > 0.55 && Math.random() < 0.02 * dt) p.smoke = true;
        const fade = Math.sin(Math.min(1, t) * Math.PI);
        const flicker = 0.75 + Math.sin(p.seed * 3 + p.life * 0.25) * 0.25;
        const alpha = fade * flicker * (1 - cool * 0.8);
        if (alpha <= 0.01) continue;
        const s = p.smoke ? p.size * 2.2 : p.size;
        ctx.globalAlpha = p.smoke ? alpha * 0.35 : alpha;
        if (p.smoke) ctx.globalCompositeOperation = "source-over";
        ctx.drawImage(p.smoke ? smoke : hot, p.x - s / 2, p.y - s / 2, s, s);
        if (p.smoke) ctx.globalCompositeOperation = "lighter";
      }
      ctx.globalAlpha = 1;
      raf = requestAnimationFrame(frame);
    };

    const start = () => {
      if (running) return;
      running = true;
      last = performance.now();
      raf = requestAnimationFrame(frame);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };

    let onScreen = true;
    const io = new IntersectionObserver(([e]) => {
      onScreen = e.isIntersecting;
      if (onScreen && !document.hidden) start();
      else stop();
    });
    io.observe(canvas);
    const onVis = () => (document.hidden || !onScreen ? stop() : start());
    document.addEventListener("visibilitychange", onVis);
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    canvas.style.opacity = "1";
    start();

    return () => {
      stop();
      io.disconnect();
      ro.disconnect();
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full opacity-0 transition-opacity duration-1000"
    />
  );
}
