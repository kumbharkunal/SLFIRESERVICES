import { ArrowUpRight, Clock, EnvelopeSimple, MapPin, Phone } from "@phosphor-icons/react/ssr";
import { Choreo } from "@/components/motion/Choreo";
import { SplitReveal } from "@/components/motion/SplitReveal";
import { address, email, emergency, hours, phones, telHref, whatsappUrl } from "@/content/site";

/** A code-drawn "you are here" plan sign that opens Google Maps — no tiles, no API key. Not to scale. */
function PlanSign() {
  const s = { fill: "none", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round" } as const;
  return (
    <a
      href={address.mapsUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Open SL Fire Service in Google Maps"
      className="group relative block overflow-hidden rounded-card border border-white/12 bg-soot-900 p-5 text-white sm:p-6"
    >
      <div className="flex items-center justify-between">
        <span className="label-mono text-amber">Location plan · not to scale</span>
        <span className="label-mono flex items-center gap-1.5 text-white/70 transition-colors group-hover:text-white">
          Open map <ArrowUpRight weight="bold" className="size-3.5" aria-hidden />
        </span>
      </div>
      <div className="dot-grid-dark relative mt-4 aspect-[4/3] overflow-hidden rounded-[10px] border border-white/8">
        <svg data-reveal="draw" viewBox="0 0 320 240" className="absolute inset-0 h-full w-full text-white/55" aria-hidden="true">
          <path {...s} strokeWidth="9" strokeOpacity="0.2" d="M-10 196L330 64" />
          <path {...s} strokeWidth="1.4" d="M-10 196L330 64" />
          <path {...s} strokeWidth="1.4" d="M70 -10l46 260M210 -10l-18 260M-10 112h330" />
          <path {...s} strokeWidth="1" strokeOpacity="0.6" d="M24 40h40v40H24zM132 28h56v44h-56zM228 132h64v50h-64zM34 150h52v52H34z" />
          <path {...s} strokeWidth="1.6" strokeDasharray="4 5" d="M164 214c0-38-6-64-14-86" className="text-amber" stroke="#F89908" />
        </svg>
        <span className="absolute left-[10%] top-[78%] label-mono -rotate-[21deg] text-[10px] text-white/55">Pipeline Rd</span>
        <span className="absolute right-[6%] top-[38%] label-mono text-[10px] text-white/55">Abbigere</span>
        {/* you are here */}
        <span className="absolute top-[52%] left-[46%] -translate-x-1/2 -translate-y-1/2">
          <span className="absolute inset-0 animate-pulse-ring rounded-full bg-red" aria-hidden="true" />
          <span className="relative block size-4 rounded-full border-[3px] border-white bg-red" />
        </span>
        <span className="absolute top-[52%] left-[46%] mt-4 ml-4 rounded-full bg-red px-2 py-1 label-mono text-[10px] text-white">You are here</span>
      </div>
      <p className="mt-4 text-[15px] text-white/80">{address.oneLine}</p>
    </a>
  );
}

export function Contact() {
  const rows = [
    ...phones.map((p) => ({ icon: Phone, label: "Call", value: p.display, href: telHref(p.e164), nums: true })),
    { icon: EnvelopeSimple, label: "Email", value: email, href: `mailto:${email}`, nums: false },
    { icon: MapPin, label: "Visit", value: `${address.lines[0]}, ${address.lines[1]}`, href: address.mapsUrl, nums: false },
  ];
  return (
    <section
      id="contact"
      data-nav-theme="dark"
      data-surface="dark"
      aria-labelledby="contact-title"
      className="relative isolate overflow-hidden bg-soot-950 text-white"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{ background: "radial-gradient(55% 60% at 10% 100%, rgb(230 65 6 / 0.18), transparent 65%)" }}
      />
      <div className="mx-auto max-w-[1440px] px-5 pt-[clamp(80px,10vw,176px)] pb-[clamp(56px,6vw,96px)] sm:px-8 lg:px-10">
        <div className="grid grid-cols-12 gap-x-6 gap-y-6">
          <SplitReveal id="contact-title" className="col-span-12 font-display text-display-xl font-extrabold uppercase lg:col-span-8">
            Talk to us
          </SplitReveal>
          <p className="col-span-12 self-end text-body-l text-white/78 lg:col-span-4">
            Tell us the building and what&rsquo;s already installed. We&rsquo;ll tell you what it needs.
          </p>
        </div>

        <Choreo>
          <div className="mt-12 grid grid-cols-12 gap-x-6 gap-y-10 lg:mt-16">
            <div className="col-span-12 lg:col-span-7">
              <a
                href={whatsappUrl()}
                target="_blank"
                rel="noopener noreferrer"
                data-reveal="rise"
                className="group flex items-center gap-4 rounded-card bg-red p-5 transition-transform duration-200 active:scale-[0.99] sm:p-6"
              >
                <span className="grid size-14 shrink-0 place-items-center rounded-full bg-white">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/icons/social/whatsapp.svg" alt="" width={30} height={30} className="size-[30px]" />
                </span>
                <span className="flex-1">
                  <span className="block font-display text-[clamp(1.6rem,1.2rem+1.4vw,2.6rem)] leading-none font-extrabold uppercase">WhatsApp us</span>
                  <span className="mt-1.5 block text-[16px] text-white/90">Photos of your site help. We reply with a plan and a quote.</span>
                </span>
                <ArrowUpRight weight="bold" className="size-6 shrink-0 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" aria-hidden />
              </a>

              <ul className="mt-3 border-t border-white/12">
                {rows.map((r) => (
                  <li key={r.value} data-reveal="rise" className="border-b border-white/12">
                    <a
                      href={r.href}
                      {...(r.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      className="group flex min-h-16 items-center gap-4 py-4"
                    >
                      <r.icon weight="bold" className="size-5 shrink-0 text-amber" aria-hidden />
                      <span className="label-mono w-14 shrink-0 text-white/55">{r.label}</span>
                      <span className={`text-[17px] font-semibold ${r.nums ? "nums" : ""} break-words`}>{r.value}</span>
                      <ArrowUpRight weight="bold" className="ml-auto size-4 shrink-0 text-white/50 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
                    </a>
                  </li>
                ))}
                <li data-reveal="rise" className="flex min-h-16 items-center gap-4 border-b border-white/12 py-4">
                  <Clock weight="bold" className="size-5 shrink-0 text-amber" aria-hidden />
                  <span className="label-mono w-14 shrink-0 text-white/55">Hours</span>
                  <span className="text-[17px] font-semibold">{hours.summary}</span>
                  <span className="label-mono ml-auto hidden text-white/45 sm:inline">Sat–Sun closed</span>
                </li>
              </ul>
            </div>
            <div className="col-span-12 lg:col-span-5">
              <PlanSign />
            </div>
          </div>
        </Choreo>
      </div>

      {/* Emergency strip */}
      <div className="powder-coat bg-red">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-3 px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-10">
          <p className="font-display text-[clamp(1.5rem,1.2rem+1.2vw,2.4rem)] leading-none font-extrabold uppercase">
            Fire emergency? Call 101 or 112 first.
          </p>
          <div className="flex gap-2">
            {emergency.map((e) => (
              <a
                key={e.number}
                href={`tel:${e.number}`}
                className="inline-flex h-12 items-center gap-2 rounded-full bg-white px-5 font-display text-[22px] leading-none font-extrabold text-soot-950 nums"
              >
                <Phone weight="fill" className="size-4 text-red-700" aria-hidden />
                {e.number}
                <span className="sr-only"> ({e.label})</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
