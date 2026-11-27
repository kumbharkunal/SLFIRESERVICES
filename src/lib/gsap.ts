import gsap from "gsap";
import { CustomEase } from "gsap/CustomEase";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

/**
 * Core GSAP setup, imported by client components only.
 * Text and SVG plugins live in lib/gsap-text.ts and lib/gsap-svg.ts so they load with the sections that need them.
 */
if (typeof window !== "undefined" && !(gsap as unknown as { __sl?: boolean }).__sl) {
  gsap.registerPlugin(useGSAP, ScrollTrigger, CustomEase);
  CustomEase.create("slOut", "0.16,1,0.3,1");
  CustomEase.create("slInOut", "0.65,0,0.35,1");
  CustomEase.create("slIn", "0.55,0,1,0.45");
  // One overshoot past the target, then a settle — the gauge needle. The only overshoot on the site.
  CustomEase.create("slNeedle", "M0,0 C0.18,0.64 0.32,1.1 0.5,1.075 0.66,1.05 0.78,0.995 1,1");
  ScrollTrigger.config({ ignoreMobileResize: true });
  gsap.defaults({ ease: "slOut", duration: 0.6 });
  (gsap as unknown as { __sl?: boolean }).__sl = true;
}

export { gsap, ScrollTrigger, CustomEase, useGSAP };
