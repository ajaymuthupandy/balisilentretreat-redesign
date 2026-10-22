/**
 * The Bali Silent Retreat logo drawn as vector + live text, so it stays sharp at any size
 * (the old file was a small 460 x 156 raster). Colours are sampled from the original:
 * labyrinth greens #85c226 / #00923f and the brand magenta #ff00cd. Caladea is the open
 * match for the Cambria face the wordmark is set in.
 */
const LIGHT = "#85c226";
const DARK = "#00923f";

// Concentric labyrinth rings, alternating light and dark. Every ring except the outer one
// opens on the left, where the entry path runs in to the centre.
const RINGS = [
  { r: 46, c: LIGHT, open: false },
  { r: 39.5, c: DARK, open: true },
  { r: 33, c: LIGHT, open: true },
  { r: 26.5, c: DARK, open: true },
  { r: 20, c: LIGHT, open: true },
  { r: 13.5, c: DARK, open: true },
];
const GAP = 0.2; // half-angle of the left-hand opening, in radians

function arc(r: number) {
  const a0 = Math.PI + GAP;
  const a1 = Math.PI - GAP;
  const p = (a: number) => `${(50 + r * Math.cos(a)).toFixed(2)} ${(50 + r * Math.sin(a)).toFixed(2)}`;
  return `M${p(a0)}A${r} ${r} 0 1 1 ${p(a1)}`;
}

export function LabyrinthMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden focusable="false" fill="none" strokeWidth={4} strokeLinecap="butt">
      {RINGS.map(({ r, c, open }) =>
        open ? <path key={r} d={arc(r)} stroke={c} /> : <circle key={r} cx="50" cy="50" r={r} stroke={c} />
      )}
      {/* The entry: two lanes running in from the outer ring to the centre */}
      <path d="M4 46.6H38" stroke={DARK} />
      <path d="M4 53.4H38" stroke={LIGHT} />
      <circle cx="50" cy="50" r="7" stroke={LIGHT} />
    </svg>
  );
}

export default function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`flex items-center gap-2.5 max-[380px]:gap-2 ${className}`}>
      <LabyrinthMark className="size-10 shrink-0 max-[380px]:size-8 max-[340px]:size-7 md:size-12" />
      <span className="flex flex-col leading-none">
        <span className="whitespace-nowrap text-[1.3125rem] font-bold tracking-[-.01em] text-[#ff00cd] max-[380px]:text-[1.0625rem] max-[340px]:text-[.9375rem] md:text-[1.5rem]">Bali Silent Retreat</span>
        <span className="mt-1 whitespace-nowrap text-[.625rem] uppercase tracking-[.08em] text-[#5a5a5a] max-[380px]:hidden md:text-[.75rem]">For meditation and wellness</span>
      </span>
    </span>
  );
}
