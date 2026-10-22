import { Clock } from "lucide-react";
import { IMAGES, ROUTE } from "@/lib/content";

export default function Location() {
  return (
    <section id="location" aria-labelledby="location-title" className="section">
      <div className="wrap grid-12 lg:items-stretch">
        <div className="lg:col-span-5 lg:self-center" data-reveal>
          <h2 id="location-title" className="display-l">
            In Tabanan&rsquo;s
            <br />
            rice terraces
          </h2>
          <p className="lede mt-[var(--stack)]">UNESCO Jatiluwih rice terraces, central Bali.</p>

          <dl className="mt-6 grid grid-cols-2 gap-4">
            <div className="clay p-5">
              <dt className="sr-only">From Ubud</dt>
              <dd className="stat text-[clamp(2rem,1.6rem+1.4vw,2.75rem)]">1 hr</dd>
              <dd className="small mt-2 text-body">northwest of Ubud</dd>
            </div>
            <div className="clay-olive p-5">
              <dt className="sr-only">From the airport</dt>
              <dd className="stat !text-ivory text-[clamp(2rem,1.6rem+1.4vw,2.75rem)]">2.5 hrs</dd>
              <dd className="small mt-2 text-ivory/85">from Denpasar airport (DPS)</dd>
            </div>
          </dl>

          <ol className="clay-pressed mt-5 p-5">
            {ROUTE.map((label, i) => {
              const last = i === ROUTE.length - 1;
              return (
                <li key={label} className={`relative pl-9 ${last ? "" : "pb-4"}`}>
                  {!last && <span className="absolute left-[11px] top-4 h-full w-0.5 rounded-full bg-line" aria-hidden />}
                  <span
                    className={`absolute left-0 top-[.2em] grid size-6 place-items-center rounded-full text-[.75rem] font-bold shadow-[var(--clay-sm)] ${last ? "bg-lotus-dark text-white" : "bg-card text-olive"}`}
                    aria-hidden
                  >
                    {i + 1}
                  </span>
                  <span className={last ? "font-bold text-ink" : "text-body"}>{label}</span>
                </li>
              );
            })}
          </ol>

          <p className="mt-5 flex items-start gap-2.5 text-body">
            <Clock size={16} strokeWidth={1.5} className="mt-[.3em] shrink-0 text-leaf" aria-hidden />
            Our Transport Coordinator emails you within 24 hours of booking.
          </p>
          <a href="#book" className="btn btn-ghost mt-5">Arrange transport</a>
        </div>

        {/* Photograph and map share one column and one width; the map fills to the text column's foot */}
        <div className="grid gap-5 sm:grid-cols-2 lg:col-span-6 lg:col-start-7 lg:grid-cols-1 lg:grid-rows-[auto_1fr] lg:self-stretch" data-reveal style={{ ["--d" as string]: "120ms" }}>
          <div className="frame aspect-[16/9] lg:aspect-[5/2]">
            <img src={IMAGES.hotSprings} alt="A guest resting in the river at the hot springs" width={2000} height={1300} loading="lazy" className="object-[50%_60%]" />
          </div>
          {/* Google's own place card (name, rating, directions, larger map) sits at the top left; nothing is layered over it */}
          <div className="frame aspect-[4/3] lg:aspect-auto lg:min-h-[220px]">
            <iframe
              title="Map to Bali Silent Retreat, Penatahan, Tabanan"
              src="https://www.google.com/maps?q=Bali+Silent+Retreat,+Penatahan,+Tabanan,+Bali&z=12&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 h-full w-full border-0"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
