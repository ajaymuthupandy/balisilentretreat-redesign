import { IMAGES, ROOMS, STAY_FEATURES } from "@/lib/content";
import { LeafBullet } from "./Botanical";

export default function Stay() {
  return (
    <section id="stay" aria-labelledby="stay-title" className="section">
      <div className="wrap">
        <div className="grid-12 md:items-end" data-reveal>
          <div className="md:col-span-6">
            <h2 id="stay-title" className="display-l">
              Simplicity, combined
              <br className="hidden sm:block" /> with luxury
            </h2>
          </div>
          <p className="lede md:col-span-6 lg:pl-[var(--col-gap)]">
            A cozy, safe eco-sanctuary built with sustainability first, surrounded by rice fields and jungle.
          </p>
        </div>

        <div className="grid-12 mt-[var(--head-gap)] md:items-stretch lg:grow">
          {/* The photo stretches to the height of the room cards, so both columns end on the same line */}
          <div className="frame aspect-[4/3] md:col-span-6 md:aspect-auto md:min-h-[22rem] lg:min-h-0" data-reveal>
            <img src={IMAGES.stay} alt="Thatched wooden bungalows facing the rice field" width={1500} height={900} loading="lazy" className="object-[50%_55%]" />
          </div>

          <div className="flex flex-col md:col-span-6 lg:justify-between" data-reveal style={{ ["--d" as string]: "100ms" }}>
            <ul className="grid gap-3.5">
              {ROOMS.map((r) => (
                <li key={r.name} className="clay clay-lift px-5 py-4 md:px-6 lg:py-3.5">
                  <h3 className="title">{r.name}</h3>
                  <p className="mt-1 text-body">{r.desc}</p>
                </li>
              ))}
            </ul>

            {/* Features and the button close the column at the foot of the photo */}
            <div className="mt-5 flex flex-col">
              <ul className="flex flex-wrap gap-2.5">
                {STAY_FEATURES.map((f) => (
                  <li key={f} className="chip">
                    <LeafBullet className="size-2.5 shrink-0 text-leaf" />
                    {f}
                  </li>
                ))}
              </ul>

              <a href="#book" className="btn btn-lotus mt-6 self-start">Check availability</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
