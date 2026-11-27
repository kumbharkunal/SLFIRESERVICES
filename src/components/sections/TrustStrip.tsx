import { Choreo } from "@/components/motion/Choreo";
import { trust } from "@/content/site";
import { cn } from "@/lib/cn";

/** Verified facts only, set like a signage plate. The rim on top is the light source between heat and safe. */
export function TrustStrip() {
  return (
    <section aria-label="Key facts" data-nav-theme="light" className="relative bg-paper">
      <Choreo>
        <div
          aria-hidden="true"
          data-reveal="rim"
          className="heat-rim fire-gradient absolute inset-x-0 top-0 h-[2px] origin-center shadow-[0_0_24px_6px_rgb(248_153_8/0.28)]"
        />
        <dl className="mx-auto grid max-w-[1440px] grid-cols-2 gap-x-6 gap-y-7 px-5 py-11 sm:px-8 lg:grid-cols-5 lg:px-10 lg:py-14">
          {trust.map((t, i) => (
            <div key={t.label} className={cn("relative pl-4 lg:pl-5", i === trust.length - 1 && "col-span-2 lg:col-span-1")}>
              <span aria-hidden="true" data-reveal="rule-v" className="absolute top-0.5 bottom-0.5 left-0 w-[2px] bg-red" />
              <dt className="label-mono text-stone">{t.label}</dt>
              <dd
                data-reveal="rise"
                className={cn(
                  "mt-2 text-[17px] leading-snug font-semibold text-soot-900",
                  t.label === "GST registered" && "font-mono text-[13px] font-medium tracking-normal break-all sm:text-[15px] sm:tracking-wide",
                )}
              >
                {t.value}
              </dd>
            </div>
          ))}
        </dl>
      </Choreo>
    </section>
  );
}
