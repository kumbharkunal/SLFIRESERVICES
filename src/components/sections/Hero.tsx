import { Phone } from "@phosphor-icons/react/ssr";
import { Fragment, type CSSProperties } from "react";
import { HazardRule, Label, SignTile } from "@/components/brand/Brand";
import { Gauge } from "@/components/brand/Gauge";
import { EmbersLazy } from "@/components/fx/EmbersLazy";
import { MagneticCta } from "@/components/ui/MagneticCta";
import { phones, telHref, whatsappUrl } from "@/content/site";
import { cn } from "@/lib/cn";
import { HeroScroll } from "./HeroScroll";

const lines = ["Ready before", "the first", "spark."];
const v = (o: Record<string, string | number>) => o as CSSProperties;
// Shared by the heading and its decorative "hot" copy, so the two always set identically.
const headline = "font-hero text-[clamp(3.25rem,20.5cqi,12rem)] leading-[0.84] font-extrabold tracking-[-0.012em] uppercase";
const opsz: CSSProperties = { fontVariationSettings: '"opsz" 72' };

export function Hero() {
  const primary = phones[0];
  return (
    <section
      id="top"
      data-nav-theme="dark"
      data-surface="dark"
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden bg-soot-950 text-white"
    >
      {/* Controlled heat: static light, then embers once the page is idle. */}
      <div
        aria-hidden="true"
        className="hero-glow pointer-events-none absolute inset-0 -z-20"
        style={{
          background:
            "radial-gradient(52% 58% at 80% 58%, rgb(248 153 8 / 0.2), transparent 62%), radial-gradient(70% 55% at 22% 112%, rgb(230 65 6 / 0.3), transparent 64%), linear-gradient(180deg, #120E0B 0%, #1A1411 100%)",
        }}
      />
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <EmbersLazy />
      </div>

      <div className="mx-auto grid min-h-svh max-w-[1440px] grid-cols-12 items-end gap-x-6 px-5 pt-28 pb-14 sm:px-8 lg:px-10 lg:pt-32 lg:pb-20">
        <div className="hero-copy @container col-span-12 lg:col-span-7">
          <p className="hero-rise flex items-center gap-3" style={v({ "--d": "0.04s" })}>
            <SignTile name="extinguisher" size="sm" />
            <Label className="text-ash">
              Fire protection<span className="hidden sm:inline"> · Abbigere</span>, Bengaluru
            </Label>
          </p>

          <div className="relative mt-7">
            <h1 id="hero-title" className={headline} style={opsz}>
              {/* Inline lines + <br>: the headline is one text block, so it is the page's LCP at first paint. */}
              {lines.map((line, i) => (
                <Fragment key={line}>
                  {/* the space keeps the heading's text "Ready before the first spark." for search and copy */}
                  {i > 0 && (
                    <>
                      {" "}
                      <br />
                    </>
                  )}
                  <span className="hot-line">{line}</span>
                </Fragment>
              ))}
            </h1>
            {/* The "hot" copy sits beside the heading (so the heading reads once), set in the same type with the
                lines as blocks: identical line boxes, swept once per line on a first visit. */}
            <div className={cn("hot-copy", headline)} style={opsz} aria-hidden="true">
              {lines.map((line, i) => (
                <span key={line} className="hot" style={v({ "--i": i })}>
                  {line}
                </span>
              ))}
            </div>
          </div>

          {/* Static on purpose: readable in the first frame. The headline sweep and the gauge carry the intro. */}
          <p className="mt-7 max-w-140 text-body-l text-white/82">
            Hydrant systems, fire alarms and extinguishers for Bengaluru&rsquo;s factories, hospitals, offices and
            apartments. We supply them, install them and test them before we hand over.
          </p>

          <div className="hero-rise mt-9 flex flex-col items-start gap-3 sm:flex-row sm:items-center" style={v({ "--d": "0.3s" })}>
            <MagneticCta href={whatsappUrl("Hi SL Fire Service, I'd like a quote for my building.")}>Get a quote on WhatsApp</MagneticCta>
            <a
              href={telHref(primary.e164)}
              className="group inline-flex h-[60px] w-full items-center justify-center gap-2.5 rounded-full border border-white/18 px-6 sm:w-auto text-[17px] font-semibold text-white transition-colors duration-200 hover:border-white/40 hover:bg-white/6"
            >
              <Phone weight="bold" className="size-5 text-amber" aria-hidden />
              <span>
                Call <span className="nums">{primary.display}</span>
              </span>
            </a>
          </div>
        </div>

        <div className="relative col-span-12 mt-12 lg:col-span-5 lg:mt-0 lg:self-center">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-1/2 -z-10 aspect-square w-[120%] -translate-x-1/2 -translate-y-1/2 rounded-full"
            style={{ background: "radial-gradient(circle, rgb(248 153 8 / 0.18), rgb(230 65 6 / 0.08) 40%, transparent 68%)" }}
          />
          <div className="hero-gauge ml-auto -mr-[16vw] w-[min(84vw,380px)] sm:-mr-[8vw] lg:mr-[-9%] lg:w-[min(42vw,580px)]">
            <Gauge idPrefix="hero" className="w-full" />
          </div>
        </div>
      </div>

      <HazardRule className="absolute inset-x-0 bottom-0" />
      <HeroScroll />
    </section>
  );
}
