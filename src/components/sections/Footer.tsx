import { HazardRule, Logo } from "@/components/brand/Brand";
import { Choreo } from "@/components/motion/Choreo";
import { business, email, flags, links, nav, phones, telHref, whatsappUrl } from "@/content/site";

/** The last sign in the building: a red fire-point panel carrying the wordmark, details on soot below. */
export function Footer() {
  const socials = [
    { name: "Instagram", href: links.instagram, icon: "/icons/social/instagram.svg" },
    { name: "WhatsApp", href: whatsappUrl(), icon: "/icons/social/whatsapp.svg" },
    ...(flags.facebookUrl ? [{ name: "Facebook", href: flags.facebookUrl, icon: "/icons/social/facebook.svg" }] : []),
  ];
  return (
    <footer data-nav-theme="dark" data-surface="dark" className="relative bg-soot-950 text-white">
      <Choreo>
        <div className="relative overflow-hidden">
          <HazardRule />
          <div className="powder-coat relative overflow-hidden bg-red px-5 pt-8 pb-4 sm:px-8 lg:px-10">
            {/* sign screws */}
            {["top-3 left-3", "top-3 right-3", "bottom-3 left-3", "bottom-3 right-3"].map((p) => (
              <span key={p} aria-hidden="true" className={`absolute ${p} size-2.5 rounded-full bg-[#9E2C08] shadow-[inset_0_1px_0_rgb(255_255_255/0.25)]`} />
            ))}
            <div className="@container mx-auto max-w-[1440px] overflow-hidden">
              <p
                data-reveal="lip"
                aria-hidden="true"
                className="font-display text-[17.3cqi] leading-[0.82] font-black tracking-[-0.01em] whitespace-nowrap uppercase"
              >
                SL Fire Service
              </p>
            </div>
          </div>
        </div>
      </Choreo>

      <div className="mx-auto grid max-w-[1440px] grid-cols-12 gap-x-6 gap-y-10 px-5 py-14 sm:px-8 lg:px-10">
        <div className="col-span-12 sm:col-span-6 lg:col-span-4">
          <Logo plate className="w-[168px]" />
          <p className="mt-5 max-w-[22rem] text-[15px] leading-relaxed text-white/70">
            Hydrant systems, fire alarms, pipelines and fire safety equipment. Supplied, installed and tested in Bengaluru.
          </p>
        </div>
        <nav aria-label="Footer" className="col-span-5 sm:col-span-3 lg:col-span-2">
          <p className="label-mono text-white/55">Site</p>
          <ul className="mt-3 space-y-2">
            {nav.map((n) => (
              <li key={n.id}>
                <a href={`#${n.id}`} className="group inline-flex min-h-8 items-center text-[15px] text-white/85 hover:text-white">
                  <span className="link-draw">{n.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="col-span-7 sm:col-span-3 lg:col-span-3">
          <p className="label-mono text-white/55">Contact</p>
          <ul className="mt-3 space-y-2 text-[15px]">
            {phones.map((p) => (
              <li key={p.id}>
                <a href={telHref(p.e164)} className="group inline-flex min-h-8 items-center text-white/85 hover:text-white nums">
                  <span className="link-draw">{p.display}</span>
                </a>
              </li>
            ))}
            <li>
              <a href={`mailto:${email}`} className="group inline-flex min-h-8 items-center text-[14px] text-white/85 hover:text-white sm:text-[15px]">
                <span className="link-draw">{email}</span>
              </a>
            </li>
          </ul>
        </div>
        <div className="col-span-12 lg:col-span-3">
          <p className="label-mono text-white/55">Business</p>
          <dl className="mt-3 space-y-1.5 text-[15px] text-white/75">
            <div>
              <dt className="sr-only">GST number</dt>
              <dd>
                GST <span className="font-mono text-[14px] text-white/90">{business.gst}</span>
              </dd>
            </div>
            <div>
              <dt className="sr-only">Listing</dt>
              <dd>
                <a href={links.indiamart} target="_blank" rel="noopener noreferrer" className="group inline-flex min-h-8 items-center text-white/85 hover:text-white">
                  <span className="link-draw">IndiaMART listing</span>
                </a>
              </dd>
            </div>
          </dl>
          <ul className="mt-5 flex gap-2.5">
            {socials.map((s) => (
              <li key={s.name}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.name}
                  className="grid size-11 place-items-center rounded-full bg-white transition-transform duration-200 hover:-translate-y-0.5"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={s.icon} alt="" width={22} height={22} className="size-[22px]" />
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="col-span-12 flex flex-col gap-2 border-t border-white/10 pt-6 text-[13px] text-white/50 sm:flex-row sm:justify-between">
          <p>
            © {business.copyrightYear} {business.name}, Abbigere, Bengaluru.
          </p>
          <p>Fire emergency: call 101 or 112.</p>
        </div>
      </div>
    </footer>
  );
}
