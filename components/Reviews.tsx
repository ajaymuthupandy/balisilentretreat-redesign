import { IMAGES, REVIEWS } from "@/lib/content";

// Vivianne's third visit leads; six more follow in an even 3 x 2 grid. Quotes shown in the
// Retreat and Food sections are kept out, so no guest is quoted twice.
const FEATURED = REVIEWS.find((r) => r.place === "featured")!;
const REST = REVIEWS.filter((r) => r.place === "grid");

export default function Reviews() {
  return (
    <section id="reviews" aria-labelledby="reviews-title">
      {/* A landscape band across the top of the panel paces the page before the guest voices */}
      <div className="frame is-band h-[clamp(90px,12svh,150px)] lg:h-auto lg:min-h-[64px] lg:grow">
        <img
          src={IMAGES.mountains}
          alt="Mountain range above the rice terraces around the retreat"
          width={2500}
          height={1000}
          loading="lazy"
          className="object-[50%_35%]"
        />
      </div>

      <div className="wrap section lg:!flex-none">
        <div className="grid-12 md:items-center">
          <div className="md:col-span-5" data-reveal>
            <h2 id="reviews-title" className="display-l">
              “Life changing,”
              <br />
              in their words
            </h2>
          </div>

          <figure className="clay-olive p-6 md:col-span-7 md:p-8 lg:col-span-6 lg:col-start-7 lg:py-6" data-reveal style={{ ["--d" as string]: "100ms" }}>
            <span className="quote-mark mb-4" aria-hidden>“</span>
            <blockquote className="quote-serif text-[clamp(1.375rem,1.1rem+1vw,1.75rem)] text-ivory">“{FEATURED.text}”</blockquote>
            <figcaption className="mt-3 text-ivory/80">
              {FEATURED.name}, {FEATURED.from}
            </figcaption>
          </figure>
        </div>

        {/* Phones swipe through the reviews in one row; larger screens keep the 3 x 2 grid */}
        <ul className="mt-[var(--head-gap)] grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5 max-sm:-mx-[var(--gutter)] max-sm:flex max-sm:snap-x max-sm:snap-mandatory max-sm:overflow-x-auto max-sm:px-[var(--gutter)] max-sm:py-3 max-sm:[scrollbar-width:none]" aria-label="Guest reviews">
          {REST.map((r) => (
            <li key={r.text} className="clay clay-lift flex flex-col justify-between gap-3 p-5 md:p-6 lg:py-5 max-sm:w-[82%] max-sm:shrink-0 max-sm:snap-start">
              <blockquote className="quote-serif text-[1.125rem] text-ink">“{r.text}”</blockquote>
              <p className="small text-olive">
                {r.from === "Common comment" ? "Heard from many guests" : `${r.name}, ${r.from}`}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
