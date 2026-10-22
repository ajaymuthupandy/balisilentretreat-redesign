import { FOOD_CHIPS, IMAGES } from "@/lib/content";

export default function Food() {
  return (
    <section id="food" aria-labelledby="food-title" className="section">
      {/* Text and the food strip on the left, the buffet on the right; both columns start and end on the same lines */}
      <div className="wrap grid-12 lg:items-stretch">
        <div className="flex flex-col lg:col-span-6" data-reveal>
          {/* "The All-Day-Buffet," stays on one line; the size steps down in the narrower lg column so it always fits */}
          <h2 id="food-title" className="display-l lg:text-[clamp(2.5rem,.9rem+3.1vw,3.5rem)]">
            <span className="whitespace-nowrap">The All-Day-Buffet,</span>
            <br />
            <span className="text-olive">five stars</span>
          </h2>
          <p className="lede mt-[var(--stack)]">
            Three organic vegetarian buffets a day, picked fresh from our gardens, plus an all-day grazing table of fruit, cookies, herbal teas and those cassava crisps.
          </p>

          <ul className="mt-5 flex flex-wrap gap-2.5" aria-label="About the food">
            {FOOD_CHIPS.map((c) => (
              <li key={c} className="chip">{c}</li>
            ))}
          </ul>

          <figure className="clay-blush mt-6 px-6 py-5 lg:mt-5 lg:py-4">
            <blockquote className="quote-serif text-[1.625rem] leading-tight text-ink">“Best food ever!”</blockquote>
            <figcaption className="small mt-1.5 text-body">The most common guest comment</figcaption>
          </figure>

          {/* The food itself, in an uneven strip of equal height pinned to the foot of the column; its height
              follows the screen so the dishes stay landscape-ish instead of becoming slivers */}
          <div className="mt-[var(--head-gap)] grid aspect-[3.4/1] grid-cols-[1fr_1.3fr_.9fr] gap-3 md:gap-4 lg:mt-auto lg:aspect-auto lg:h-[clamp(130px,22svh,230px)]">
            <div className="frame">
              <img src={IMAGES.food} alt="A garden bowl of red rice, roasted vegetables and fresh salad" width={1500} height={1500} loading="lazy" />
            </div>
            <div className="frame">
              <img src={IMAGES.juices} alt="Fresh juices in glass jugs on the grazing table" width={1500} height={1100} loading="lazy" className="object-[50%_60%]" />
            </div>
            <div className="frame">
              <img src={IMAGES.salad} alt="A bright chopped vegetable salad with fresh herbs" width={1200} height={1000} loading="lazy" />
            </div>
          </div>
        </div>

        {/* The buffet fills the full height of the text column */}
        <div className="frame aspect-[3/2] lg:col-span-6 lg:aspect-auto lg:min-h-0" data-reveal style={{ ["--d" as string]: "100ms" }}>
          <img src={IMAGES.buffet} alt="The organic vegetarian buffet laid out in the open-air dining space" width={800} height={400} loading="lazy" />
        </div>
      </div>
    </section>
  );
}
