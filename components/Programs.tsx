import { Flame, Music, Sun, Sunrise, Waves } from "lucide-react";
import { DAY, IMAGES, PROGRAM_TILES } from "@/lib/content";

// Quadratic bezier for the sun's path across the day. With the end points at the
// box edges x(t) = t·W, so each stop sits at the centre of one of five equal columns.
const W = 1000;
const H = 260;
// A low arc keeps the tray short: it peaks at y=160, so the viewBox starts just above the sun (r=14)
const TOP = 140;
const P0 = { x: 0, y: 240 };
const P1 = { x: 500, y: 80 };
const P2 = { x: 1000, y: 240 };
const ARC = `M${P0.x} ${P0.y} Q${P1.x} ${P1.y} ${P2.x} ${P2.y}`;

const at = (t: number) => ({
  x: (1 - t) ** 2 * P0.x + 2 * (1 - t) * t * P1.x + t ** 2 * P2.x,
  y: (1 - t) ** 2 * P0.y + 2 * (1 - t) * t * P1.y + t ** 2 * P2.y,
});

const ICONS = [Sunrise, Waves, Sun, Music, Flame];

export default function Programs() {
  return (
    <section id="programs" aria-labelledby="programs-title" className="section">
      <div className="wrap">
        {/* Left: intro with the octagon photo filling the rest of the column.
            Right: the day's rhythm in a pressed tray, then the program cards. Both columns end together. */}
        <div className="grid-12 lg:grow lg:items-stretch">
          <div className="flex flex-col lg:col-span-5" data-reveal>
            <h2 id="programs-title" className="display-l">
              A day
              <br />
              in silence
            </h2>
            <p className="lede mt-[var(--stack)]">Over 20 programs focused on meditation, movement and gentle self-reflection. Join in, or simply be.</p>
            <a href="#book" className="btn btn-ghost mt-6 self-start">Join the rhythm</a>
            <div className="frame mt-[var(--head-gap)] aspect-[16/9] lg:aspect-auto lg:min-h-52 lg:flex-1">
              <img src={IMAGES.octagon} alt="Guests in a gentle yoga twist in the open-air octagon bale above the rice fields" width={1384} height={900} loading="lazy" className="object-[55%_60%]" />
            </div>
          </div>

          <div className="flex flex-col gap-5 lg:col-span-7 lg:justify-between lg:gap-4" data-reveal style={{ ["--d" as string]: "120ms" }}>
            {/* The sun's arc across the daily rhythm; labels flow beneath it in a 5-column grid */}
            <div className="clay-pressed hidden px-6 pb-4 pt-4 md:block">
              <svg viewBox={`0 ${TOP} ${W} ${H - TOP}`} className="block h-auto w-full overflow-visible" aria-hidden>
                <line x1="0" y1={P0.y} x2={W} y2={P0.y} stroke="#d9d5c2" strokeWidth="2" strokeLinecap="round" />
                <path d={ARC} fill="none" stroke="#6f8a45" strokeWidth="2" strokeDasharray="1 9" strokeLinecap="round" />
                <circle r="14" fill="#c6a34a" className="sun-moving">
                  <animateMotion dur="30s" repeatCount="indefinite" path={ARC} />
                </circle>
                <circle cx={at(0.5).x} cy={at(0.5).y} r="14" fill="#c6a34a" className="sun-static" />
                {DAY.map((d) => {
                  const pt = at(d.t);
                  return (
                    <g key={d.when + d.what}>
                      <line x1={pt.x} y1={pt.y} x2={pt.x} y2={P0.y} stroke="#cdd2b9" strokeWidth="1" strokeDasharray="2 5" />
                      <circle cx={pt.x} cy={pt.y} r="7" fill="#fcfbf6" stroke="#42572b" strokeWidth="2" />
                    </g>
                  );
                })}
              </svg>
              <ol className="mt-3 grid grid-cols-5 text-center">
                {DAY.map((d, i) => {
                  const Icon = ICONS[i];
                  return (
                    <li key={d.when + d.what} className="px-1">
                      <span className="clay-icon is-sm mx-auto" aria-hidden>
                        <Icon size={16} strokeWidth={1.75} />
                      </span>
                      <p className="mt-2 font-bold leading-tight text-ink lg:text-[.9375rem] xl:text-base">{d.when}</p>
                      <p className="small mt-0.5 min-h-[3.1em] text-body">{d.what}</p>
                    </li>
                  );
                })}
              </ol>
            </div>

            {/* Mobile: vertical timeline of clay rows */}
            <ol className="grid grid-cols-2 gap-3 md:hidden">
              {DAY.map((d, i) => {
                const Icon = ICONS[i];
                return (
                  <li key={d.when + d.what} className="clay flex items-center gap-3 p-3 last:col-span-2">
                    <span className="clay-icon is-sm" aria-hidden>
                      <Icon size={16} strokeWidth={1.75} />
                    </span>
                    <div>
                      <p className="font-bold leading-tight text-ink">{d.when}</p>
                      <p className="small text-body">{d.what}</p>
                    </div>
                  </li>
                );
              })}
            </ol>

            {/* Explore runs full width; weekly and monthly share the row below */}
            <div className="grid gap-4 sm:grid-cols-2 sm:items-start">
              {PROGRAM_TILES.map((tile, i) => (
                <div key={tile.title} className={`p-5 md:p-6 lg:px-5 lg:py-4 ${i === 0 ? "clay-olive sm:col-span-2" : i === 1 ? "clay" : "clay-blush"}`}>
                  <h3 className="text-[1.25rem]">{tile.title}</h3>
                  <ul className="mt-3 flex flex-wrap gap-2 lg:mt-2.5 lg:gap-1.5">
                    {tile.items.map((item) => (
                      <li key={item} className={`chip ${i === 0 ? "!bg-ivory/15 !text-ivory !shadow-[inset_0_2px_4px_rgb(255_255_255/.2),inset_0_-4px_8px_-2px_rgb(0_0_0/.2)]" : ""}`}>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
