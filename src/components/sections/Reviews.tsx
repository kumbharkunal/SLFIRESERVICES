import { ArrowUpRight, Star } from "@phosphor-icons/react/ssr";
import { Choreo } from "@/components/motion/Choreo";
import { SplitReveal } from "@/components/motion/SplitReveal";
import { flags, instagramPosts, links, reviews } from "@/content/site";

/** Real reviews only (verbatim), on a hanging service tag — plus Instagram as proof of work. */
export function Reviews() {
  return (
    <section
      id="reviews"
      data-nav-theme="dark"
      data-surface="dark"
      aria-labelledby="reviews-title"
      className="relative isolate overflow-hidden bg-soot-950 text-white"
    >
      <div className="mx-auto max-w-[1440px] px-5 py-[clamp(80px,10vw,176px)] sm:px-8 lg:px-10">
        <SplitReveal id="reviews-title" className="font-display text-display-l font-extrabold uppercase">
          Word from the site
        </SplitReveal>

        <Choreo>
          <div className="mt-14 grid grid-cols-12 gap-x-6 gap-y-12 lg:mt-20">
            {flags.showReviews &&
              reviews.map((r) => (
                <figure key={r.name} className="col-span-12 lg:col-span-6">
                  <div data-reveal="swing" className="relative mx-auto max-w-[560px] lg:mx-0">
                    <svg viewBox="0 0 120 60" className="mx-auto -mb-1 block w-24 text-white/55" aria-hidden="true">
                      <path d="M60 2C55 22 66 36 60 58" fill="none" stroke="currentColor" strokeWidth="1.6" />
                    </svg>
                    <div className="relative rounded-[18px] bg-paper p-6 pt-10 text-soot-950 shadow-[0_40px_80px_-40px_rgb(0_0_0/0.8)] sm:p-8 sm:pt-12">
                      <span aria-hidden="true" className="absolute top-3.5 left-1/2 size-5 -translate-x-1/2 rounded-full border-[3px] border-soot-900/70 bg-soot-950" />
                      <div className="flex items-center justify-between border-b-2 border-soot-950 pb-2">
                        <span className="label-mono">{r.source}</span>
                        <span role="img" className="flex gap-0.5 text-red-700" aria-label={`${r.rating} out of 5 stars`}>
                          {Array.from({ length: r.rating }).map((_, i) => (
                            <Star key={i} weight="fill" className="size-4" aria-hidden />
                          ))}
                        </span>
                      </div>
                      <blockquote className="mt-5 text-[19px] leading-relaxed text-soot-900">&ldquo;{r.text}&rdquo;</blockquote>
                      <figcaption className="mt-5 flex items-center justify-between gap-4">
                        <span className="text-[15px] font-semibold">
                          {r.name} <span className="font-normal text-stone">· {r.when}</span>
                        </span>
                        <a href={r.url} target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-1.5 text-[15px] font-semibold text-red-700">
                          <span className="link-draw">Read on Google</span>
                          <ArrowUpRight weight="bold" className="size-4" aria-hidden />
                        </a>
                      </figcaption>
                    </div>
                  </div>
                </figure>
              ))}

            <div className="col-span-12 lg:col-span-5 lg:col-start-8">
              <div className="flex items-center gap-3">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/icons/social/instagram.svg" alt="" width={28} height={28} className="size-7" />
                <a href={links.instagram} target="_blank" rel="noopener noreferrer" className="group text-[18px] font-semibold">
                  <span className="link-draw">{links.instagramHandle}</span>
                </a>
              </div>
              <p className="mt-3 text-[16px] text-white/70">Recent work and notes from the team, on Instagram.</p>
              <ul className="mt-6 border-t border-white/12">
                {instagramPosts.map((p) => (
                  <li key={p.url} data-reveal="rise" className="border-b border-white/12">
                    <a href={p.url} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-4 py-4">
                      <span className="label-mono w-12 shrink-0 text-amber">{p.type}</span>
                      <span className="text-[16px] font-semibold transition-colors duration-200 group-hover:text-amber">{p.title}</span>
                      <span className="label-mono ml-auto shrink-0 text-white/55">{p.when}</span>
                      <ArrowUpRight weight="bold" className="size-4 shrink-0 text-white/60 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Choreo>
      </div>
    </section>
  );
}
