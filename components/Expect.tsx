import { Beef, Coffee, MessageCircle, Milk, Plus, Smartphone, Wine } from "lucide-react";
import { CONTACT, FAQ, IMAGES, RULES } from "@/lib/content";
import { WhatsAppIcon } from "./icons";

const ICONS = { talk: MessageCircle, phone: Smartphone, coffee: Coffee, wine: Wine, beef: Beef, milk: Milk };

export default function Expect() {
  return (
    <section id="expect" aria-labelledby="expect-title" className="section">
      <div className="wrap">
        <div className="grid-12 lg:grow lg:items-stretch">
          <div className="lg:col-span-6" data-reveal>
            <h2 id="expect-title" className="display-l">
              The art
              <br />
              of nothing
            </h2>
            <p className="lede mt-[var(--stack)]">Guests say there is no other place like it on the planet. A few gentle agreements make that possible.</p>

            <ul className="mt-5 grid grid-cols-3 gap-3 sm:grid-cols-6 lg:mt-4">
              {RULES.map((r) => {
                const Icon = ICONS[r.icon];
                return (
                  <li key={r.icon} className="clay flex flex-col items-center gap-2 px-1.5 py-3 text-center lg:py-2.5">
                    <span className="strike clay-icon is-sm !bg-blush !text-lotus-deep">
                      <Icon size={18} strokeWidth={1.6} aria-hidden />
                    </span>
                    <span className="small leading-tight text-ink">{r.label}</span>
                  </li>
                );
              })}
            </ul>
            <p className="small mt-3 text-body">*Devices are fine at the office, Co-Work-Space and Hot-Springs.</p>
          </div>

          <figure className="lg:col-span-6 lg:flex lg:flex-col" data-reveal style={{ ["--d" as string]: "120ms" }}>
            <div className="frame aspect-[5/2] lg:aspect-auto lg:min-h-[150px] lg:flex-1">
              <img src={IMAGES.cryingBench} alt="A guest sitting quietly on the crying bench in the jungle garden" width={800} height={400} loading="lazy" className="object-[25%_60%]" />
            </div>
            <figcaption className="clay-blush mt-4 px-5 py-3.5 text-lg leading-snug text-ink">
              <strong className="font-bold text-lotus-deep">Note:</strong> the first 3 days can be challenging. Then the stillness sets in.
            </figcaption>
          </figure>
        </div>

        <div className="grid-12 mt-[var(--head-gap)] md:items-start">
          <div className="clay-mint p-6 md:col-span-5 md:p-7 lg:py-6">
            <h3 className="display-m font-normal">Good to know</h3>
            <p className="mt-3 max-w-[30ch] text-body">Anything else on your mind? The bookings team answers on WhatsApp.</p>
            <a href={CONTACT.whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn-ghost mt-5">
              <WhatsAppIcon className="size-4 text-[#1f9e4f]" /> Ask a question
            </a>
          </div>
          <div className="grid gap-2.5 md:col-span-7 lg:gap-2">
            {FAQ.map((f) => (
              <details key={f.q} className="clay transition-[background-color,box-shadow] duration-300">
                <summary className="flex min-h-12 items-center justify-between gap-6 px-5 py-2 text-lg lg:min-h-11 lg:py-1.5 text-ink transition-colors hover:text-olive">
                  {f.q}
                  <span className="clay-icon is-sm !size-8">
                    <Plus size={16} strokeWidth={1.75} className="acc-icon transition-transform" aria-hidden />
                  </span>
                </summary>
                <p className="max-w-2xl px-5 pb-5 pr-14 text-body">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
