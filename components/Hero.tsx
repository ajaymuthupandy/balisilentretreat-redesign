"use client";
import { useEffect, useState } from "react";
import { ArrowDown } from "lucide-react";
import { HERO_QUOTES, IMAGES } from "@/lib/content";
import BreathRing from "./BreathRing";

const SLIDES = IMAGES.heroDesktop.map((d, i) => ({ desktop: d, mobile: IMAGES.heroMobile[i] }));

export default function Hero() {
  const [i, setI] = useState(0);
  // The slideshow rests while a pointer or keyboard focus is on the hero,
  // so nothing moves while someone is reading or acting
  const [held, setHeld] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches), []);

  useEffect(() => {
    if (reduced || held) return;
    const t = setInterval(() => setI((v) => (v + 1) % SLIDES.length), 6500);
    return () => clearInterval(t);
  }, [i, reduced, held]);

  const quote = HERO_QUOTES[i % HERO_QUOTES.length];

  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="bg-olive-deep text-white"
      onMouseEnter={() => setHeld(true)}
      onMouseLeave={() => setHeld(false)}
      onFocus={() => setHeld(true)}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setHeld(false)}
    >
      {SLIDES.map((s, idx) => (
        <div key={s.desktop} className={`slide absolute inset-0 -z-10 ${idx === i ? "is-active" : ""}`} aria-hidden={idx !== i}>
          <picture>
            <source media="(max-width: 767px)" srcSet={s.mobile} />
            <img
              src={s.desktop}
              alt={idx === 0 ? "Rice terraces and mountains seen from the lodge at Bali Silent Retreat" : ""}
              width={1500}
              height={630}
              className="h-full w-full object-cover object-[50%_60%]"
              fetchPriority={idx === 0 ? "high" : "low"}
              loading={idx === 0 ? "eager" : "lazy"}
            />
          </picture>
        </div>
      ))}
      {/* Scrims so the type reads over any slide */}
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(22,28,12,.6),rgba(22,28,12,.18)_60%,rgba(22,28,12,0))]" aria-hidden />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-2/3 bg-[linear-gradient(transparent,rgba(22,28,12,.62))]" aria-hidden />

      <div className="wrap relative flex h-[clamp(520px,calc(100svh-var(--header-h)-2*var(--panel-gap)),820px)] flex-col justify-end pb-6 md:pb-10">
        <div className="absolute right-[var(--gutter)] top-10 hidden w-36 rounded-full bg-white/10 p-3 shadow-[inset_0_3px_8px_rgb(255_255_255/.3),inset_0_-10px_20px_-8px_rgb(0_0_0/.3),0_20px_40px_-20px_rgb(0_0_0/.6)] backdrop-blur-sm lg:block xl:w-40">
          <BreathRing />
        </div>

        <div className="grid items-end gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <h1 id="hero-title" className="display-xl max-w-[12ch] text-white">
              Safe, simple, serene.
            </h1>
            <p className="mt-4 text-lg text-white/90 md:text-xl">Clean air. Clean water. Clean food. Clean energy.</p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a href="#book" className="btn btn-lotus">Book your stay</a>
              <a href="#retreat" className="btn btn-light">
                Discover <ArrowDown size={16} aria-hidden />
              </a>
            </div>
          </div>

          <div className="lg:col-span-4 lg:col-start-9">
            <figure key={i} className="fade-quote rounded-[var(--r-card)] bg-white/12 p-5 max-sm:hidden shadow-[inset_0_2px_6px_rgb(255_255_255/.3),inset_0_-12px_24px_-12px_rgb(0_0_0/.35),0_24px_40px_-24px_rgb(0_0_0/.7)] backdrop-blur-md md:p-6">
              <blockquote className="quote-serif text-lg text-white md:text-xl">“{quote.text}”</blockquote>
              <figcaption className="mt-2 text-[.95rem] text-white/80">{quote.name}</figcaption>
            </figure>
            {/* Each dot keeps its small look but has a 44 px tall, 24 px wide hit area */}
            <div className="mt-4 flex items-center pl-5 max-sm:-ml-1 max-sm:pl-0">
              {SLIDES.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  aria-pressed={idx === i}
                  aria-label={`Show photograph ${idx + 1} of ${SLIDES.length}`}
                  onClick={() => setI(idx)}
                  className="group grid h-11 min-w-6 place-items-center px-1"
                >
                  <span className={`block h-2 rounded-full transition-[width,background-color] duration-500 ${idx === i ? "w-10 bg-white" : "w-2 bg-white/45 group-hover:bg-white/75"}`} />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
