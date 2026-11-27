import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { MorphSVGPlugin } from "gsap/MorphSVGPlugin";
import { gsap } from "./gsap";

if (typeof window !== "undefined") gsap.registerPlugin(DrawSVGPlugin, MorphSVGPlugin);

export { DrawSVGPlugin, MorphSVGPlugin };
