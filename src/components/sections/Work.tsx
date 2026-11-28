import { ArrowUpRight } from "@phosphor-icons/react/ssr";
import { Choreo } from "@/components/motion/Choreo";
import { SplitReveal } from "@/components/motion/SplitReveal";
import { SlotImage, slotInfo } from "@/components/ui/SlotImage";
import { links, workPhotos } from "@/content/site";
import { cn } from "@/lib/cn";

/**
 * Work photos. Until the client's own project photos arrive these are openly licensed sample photos
 * (site.ts → workPhotos): the intro says so, and each caption carries its author and licence and links to
 * the source, as CC BY-SA requires. Never AI images here. Hidden if no photo is present.
 */
export function Work() {
  const photos = workPhotos.filter((p) => !slotInfo(p.slot).placeholder);
  if (photos.length === 0) return null;
  return (
    <section id="work" data-nav-theme="light" aria-labelledby="work-title" className="relative bg-paper">
      <div className="mx-auto max-w-[1440px] px-5 py-[clamp(80px,10vw,176px)] sm:px-8 lg:px-10">
        <div className="grid grid-cols-12 gap-x-6 gap-y-6">
          <SplitReveal id="work-title" className="col-span-12 font-display text-display-l font-extrabold text-soot-950 uppercase lg:col-span-6">
            On the job
          </SplitReveal>
          <p className="col-span-12 self-end text-body-l text-charcoal lg:col-span-4 lg:col-start-9">
            Risers, valve sets and welded mains: the work we take on. These are sample photos until our own project
            photos are up.
          </p>
        </div>

        <Choreo>
          <div className="mt-14 grid grid-cols-12 gap-x-6 gap-y-10 lg:mt-20">
            {photos.map((p, i) => (
              <figure key={p.slot} className={cn("col-span-12", i === 0 ? "lg:col-span-7" : "lg:col-span-5 lg:mt-28")}>
                <a href={p.url} target="_blank" rel="noopener noreferrer" className="group block">
                  <div data-reveal="shutter" data-delay={i * 0.12} className="overflow-hidden rounded-card bg-soot-950">
                    <SlotImage
                      slot={p.slot}
                      sizes={i === 0 ? "(min-width: 1024px) 56vw, 100vw" : "(min-width: 1024px) 38vw, 100vw"}
                      className="aspect-[4/3]"
                      imgClassName="transition-transform duration-[1.2s] ease-out-expo group-hover:scale-[1.03]"
                    />
                  </div>
                  <figcaption className="mt-4 flex items-start justify-between gap-4 border-t border-soot-950/12 pt-3">
                    <span>
                      <span className="block text-[17px] font-semibold text-soot-900">{p.caption}</span>
                      <span className="label-mono mt-1 block text-stone">Sample photo · {p.credit}</span>
                    </span>
                    <ArrowUpRight weight="bold" className="mt-1 size-5 shrink-0 text-red-700 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
                  </figcaption>
                </a>
              </figure>
            ))}
          </div>
        </Choreo>

        <a href={links.indiamart} target="_blank" rel="noopener noreferrer" className="group mt-12 inline-flex items-center gap-2 text-[16px] font-semibold text-red-700">
          <span className="link-draw">See our full range on IndiaMART</span>
          <ArrowUpRight weight="bold" className="size-4" aria-hidden />
        </a>
      </div>
    </section>
  );
}
