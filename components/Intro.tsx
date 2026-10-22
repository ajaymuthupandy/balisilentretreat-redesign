import { ArrowRight, Leaf, Users, UtensilsCrossed } from "lucide-react";
import { IMAGES, REVIEWS, STATS } from "@/lib/content";

const STAT_ICONS = [Leaf, Users, UtensilsCrossed, Leaf];
const [LEAD, ...MORE] = REVIEWS.filter((r) => r.place === "intro");

export default function Intro() {
  return (
    <section id="retreat" aria-labelledby="retreat-title">
      <div className="wrap section">
        <div className="grid-12 lg:items-center">
          <div className="lg:col-span-5" data-reveal>
            <h2 id="retreat-title" className="display-l">
              Retreat into
              <br />
              silence
            </h2>
            <p className="lede mt-[var(--stack)]">
              A hidden eco-sanctuary in Tabanan with natural healing wellness programs. Most guests come solo, for their own inner journey in profound peace.
            </p>
            <a href="#reviews" className="btn btn-ghost mt-6">What the guests say <ArrowRight size={18} strokeWidth={1.5} aria-hidden /></a>
          </div>

          {/* Four facts as clay tiles in a 2x2 grid; the first one is filled to lead the eye */}
          <ul className="grid grid-cols-2 gap-3 sm:gap-4 lg:col-span-7">
            {STATS.map((s, i) => {
              const Icon = STAT_ICONS[i];
              const lead = i === 0;
              return (
                <li
                  key={s.value}
                  data-reveal
                  style={{ ["--d" as string]: `${i * 80}ms` }}
                  className={`clay-lift flex items-start gap-4 p-5 max-sm:flex-col max-sm:gap-3 max-sm:p-4 md:p-6 lg:p-4 xl:p-5 ${lead ? "clay-olive" : "clay"}`}
                >
                  <span className={`clay-icon ${lead ? "!bg-ivory/15 !text-ivory" : ""}`} aria-hidden>
                    <Icon size={22} strokeWidth={1.5} />
                  </span>
                  <div>
                    <p className={`stat ${lead ? "!text-ivory" : ""}`}>{s.value}</p>
                    <p className={`small mt-1.5 max-w-[30ch] ${lead ? "text-ivory/85" : "text-body"}`}>{s.text}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Two guest voices beside a garden detail; on wide screens this row takes the spare height */}
        <div className="grid-12 mt-[var(--head-gap)] md:items-stretch lg:grow">
          <div className="frame aspect-[16/9] md:col-span-5 md:aspect-auto md:min-h-64 lg:col-span-4 lg:min-h-0" data-reveal>
            <img src={IMAGES.flower} alt="Flowering grasses at the edge of the rice field" width={845} height={684} loading="lazy" className="object-[50%_40%]" />
          </div>

          {/* On wide screens the card is as tall as the photo: the quotes sit together at the top and
              the link closes the card at its foot */}
          <div className="clay flex flex-col p-6 md:col-span-7 md:p-8 lg:col-span-8 lg:p-6" data-reveal style={{ ["--d" as string]: "100ms" }}>
            <span className="quote-mark" aria-hidden>“</span>
            <div className="mt-4 grid gap-5 lg:grid-cols-2 lg:items-start lg:gap-6">
              <figure>
                <blockquote className="quote-serif text-[clamp(1.25rem,1.05rem+.8vw,1.5rem)] leading-snug text-ink lg:text-[clamp(1.25rem,3svh,2.125rem)]">
                  “{LEAD.text}”
                </blockquote>
                <figcaption className="small mt-2 text-body">{LEAD.name}, {LEAD.from}</figcaption>
              </figure>
              <div className="grid gap-3">
                {MORE.map((q, i) => (
                  <figure
                    key={q.name}
                    // The third voice only shows where a tall screen leaves room for it
                    className={`clay-pressed p-4 md:p-5 ${i > 0 ? "hidden [@media(min-width:1024px)_and_(min-height:860px)]:block" : ""}`}
                  >
                    <blockquote className="quote-serif text-[1.125rem] text-ink">“{q.text}”</blockquote>
                    <figcaption className="small mt-2 text-body">{q.name}, {q.from}</figcaption>
                  </figure>
                ))}
              </div>
            </div>
            <a href="#reviews" className="link-arrow mt-5 self-start lg:mt-auto lg:pt-4">More comments <ArrowRight size={18} strokeWidth={1.5} aria-hidden /></a>
          </div>
        </div>
      </div>
    </section>
  );
}
