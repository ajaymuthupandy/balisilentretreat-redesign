"use client";
import { useRef } from "react";
import { Play, Wifi, BatteryCharging, PenLine } from "lucide-react";
import { IMAGES, YOUTUBE_360 } from "@/lib/content";
import VideoModal, { type VideoModalHandle } from "./VideoModal";

const AMENITIES = [
  { Icon: Wifi, label: "Free Wi-Fi" },
  { Icon: BatteryCharging, label: "Charging station" },
  { Icon: PenLine, label: "A book & pen for every guest" },
];

export default function CoWork() {
  const modal = useRef<VideoModalHandle>(null);

  return (
    <section id="cowork" aria-labelledby="cowork-title" className="section">
      <div className="wrap">
        <div className="grid-12 md:items-end" data-reveal>
          <div className="md:col-span-7 lg:col-span-6">
            <h2 id="cowork-title" className="display-l">
              Tech, trees
              <br />
              &amp; nature
            </h2>
            <p className="lede mt-[var(--stack)]">A Co-Work-Space with a 360° view for nomads and needed online tasks, while the rest stays offline.</p>
          </div>

          <ul className="grid gap-3 md:col-span-5 lg:col-start-8">
            {AMENITIES.map(({ Icon, label }) => (
              <li key={label} className="clay flex items-center gap-3.5 p-3 pr-5 text-ink">
                <span className="clay-icon is-sm" aria-hidden>
                  <Icon size={17} strokeWidth={1.75} />
                </span>
                {label}
              </li>
            ))}
          </ul>
        </div>

        {/* The pavilion leads; the lodge counter sits beside it at the same height */}
        <div className="mt-[var(--head-gap)] grid gap-3 md:h-[clamp(220px,22vw,320px)] md:grid-cols-[2fr_1fr] md:gap-5 lg:h-auto lg:min-h-[220px] lg:grow" data-reveal style={{ ["--d" as string]: "100ms" }}>
          <div className="frame aspect-[2/1] md:aspect-auto md:h-full">
            <img src={IMAGES.cowork} alt="The open-air Co-Work Space with its 360° view of mountains and rice fields" width={800} height={400} loading="lazy" />
            {/* Soft scrim so the play pill reads as part of the photo */}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-black/45 to-transparent" aria-hidden />
            <button
              type="button"
              onClick={() => modal.current?.open()}
              className="group absolute bottom-4 left-4 flex items-center gap-3 rounded-full bg-ivory/90 py-1.5 pl-1.5 pr-5 text-[0.95rem] font-bold text-ink shadow-[0_12px_24px_-10px_rgb(0_0_0/0.55),inset_0_2px_4px_rgb(255_255_255/.9),inset_0_-5px_10px_-3px_rgb(84_98_55/.2)] backdrop-blur-md transition-colors hover:bg-ivory hover:text-olive md:bottom-5 md:left-5"
            >
              <span className="grid size-9 place-items-center rounded-full bg-lotus-dark text-white shadow-[inset_0_2px_4px_rgb(255_255_255/.3),inset_0_-4px_8px_-2px_rgb(80_20_50/.4)] transition-transform group-hover:scale-105">
                <Play size={14} fill="currentColor" aria-hidden />
              </span>
              Watch the 360° view
            </button>
          </div>
          <div className="frame aspect-[16/9] md:aspect-auto">
            <img src={IMAGES.coworkLodge} alt="Guests working at the lodge counter above the jungle" width={1500} height={844} loading="lazy" className="object-[60%_50%]" />
          </div>
        </div>
      </div>

      <VideoModal ref={modal} videoId={YOUTUBE_360} title="Bali Silent Retreat 360° view" />
    </section>
  );
}
