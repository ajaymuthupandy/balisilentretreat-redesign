/**
 * Botanical line art: tropical leaves, leaf branches, frangipani and small sprigs.
 * Shapes are generated from curves so every leaf is slightly different, and all
 * strokes stay hairline at any size (non-scaling-stroke). Purely decorative:
 * hidden from assistive technology and never interactive.
 */
type Pt = [number, number];

const r = (n: number) => Math.round(n * 10) / 10;
const p = ([x, y]: Pt) => `${r(x)} ${r(y)}`;

function cubic(a: Pt, b: Pt, c: Pt, d: Pt, t: number): { pt: Pt; angle: number } {
  const u = 1 - t;
  const pt: Pt = [
    u * u * u * a[0] + 3 * u * u * t * b[0] + 3 * u * t * t * c[0] + t * t * t * d[0],
    u * u * u * a[1] + 3 * u * u * t * b[1] + 3 * u * t * t * c[1] + t * t * t * d[1],
  ];
  const dx = 3 * u * u * (b[0] - a[0]) + 6 * u * t * (c[0] - b[0]) + 3 * t * t * (d[0] - c[0]);
  const dy = 3 * u * u * (b[1] - a[1]) + 6 * u * t * (c[1] - b[1]) + 3 * t * t * (d[1] - c[1]);
  return { pt, angle: Math.atan2(dy, dx) };
}

/** Smooth path through points (Catmull-Rom converted to cubic Béziers). */
function smooth(pts: Pt[]): string {
  let d = `M${p(pts[0])}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] ?? pts[i];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[i + 2] ?? p2;
    const c1: Pt = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2: Pt = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += `C${p(c1)} ${p(c2)} ${p(p2)}`;
  }
  return d;
}

/** An almond leaf from a base point, with a faint midrib. */
function leaf(base: Pt, angle: number, len: number, width: number): string {
  const dx = Math.cos(angle);
  const dy = Math.sin(angle);
  const nx = -dy;
  const ny = dx;
  const tip: Pt = [base[0] + dx * len, base[1] + dy * len];
  const m: Pt = [base[0] + dx * len * 0.42, base[1] + dy * len * 0.42];
  const c1: Pt = [m[0] + nx * width, m[1] + ny * width];
  const c2: Pt = [m[0] - nx * width * 0.85, m[1] - ny * width * 0.85];
  const v: Pt = [base[0] + dx * len * 0.8, base[1] + dy * len * 0.8];
  return `M${p(base)}Q${p(c1)} ${p(tip)}Q${p(c2)} ${p(base)}M${p(base)}L${p(v)}`;
}

/** A curving stem with alternating leaves, drawn in a 160 × 360 box. */
function branchPaths(count = 9, seed = 0): { stem: string; leaves: string; tip: Pt } {
  const a: Pt = [84, 356];
  const b: Pt = [66, 250];
  const c: Pt = [108, 140];
  const d: Pt = [86, 12];
  const stem = `M${p(a)}C${p(b)} ${p(c)} ${p(d)}`;
  let leaves = "";
  for (let i = 0; i < count; i++) {
    const t = 0.1 + (i / count) * 0.84;
    const { pt, angle } = cubic(a, b, c, d, t);
    const side = (i + seed) % 2 === 0 ? 1 : -1;
    const len = 50 * (1 - t * 0.5);
    leaves += leaf(pt, angle + side * (0.85 + ((i * 7) % 3) * 0.06), len, len * 0.44);
  }
  // A closing leaf at the tip
  const end = cubic(a, b, c, d, 1);
  leaves += leaf(end.pt, end.angle, 22, 10);
  return { stem, leaves, tip: end.pt };
}

/** A broad tropical leaf with paired veins, drawn in a 200 × 300 box. */
function tropicalPaths(): { outline: string; veins: string } {
  const base: Pt = [100, 294];
  const tip: Pt = [92, 10];
  const mid = (t: number): Pt => [base[0] + (tip[0] - base[0]) * t + Math.sin(t * Math.PI) * 10, base[1] + (tip[1] - base[1]) * t];
  const half = (t: number) => 74 * Math.pow(Math.sin(Math.PI * Math.pow(t, 0.8)), 0.85);
  const N = 22;
  const left: Pt[] = [];
  const right: Pt[] = [];
  for (let i = 0; i <= N; i++) {
    const t = i / N;
    const [x, y] = mid(t);
    left.push([x - half(t), y]);
    right.push([x + half(t) * 0.94, y]);
  }
  const outline = smooth([...left, ...right.reverse().slice(1)]) + "Z";
  let veins = smooth(Array.from({ length: 12 }, (_, i) => mid(i / 11)));
  for (let k = 1; k <= 8; k++) {
    const t = k / 9.6;
    const s = mid(t);
    const t2 = Math.min(t + 0.09, 0.98);
    const e = mid(t2);
    const w = half(t2) * 0.9;
    veins += `M${p(s)}Q${p([s[0] - w * 0.55, e[1] + 6])} ${p([e[0] - w, e[1]])}`;
    veins += `M${p(s)}Q${p([s[0] + w * 0.52, e[1] + 6])} ${p([e[0] + w * 0.94, e[1]])}`;
  }
  return { outline, veins };
}

/** Five pinwheel petals around a centre, in a -50…50 box. */
const PETAL = "M0 0C-15 -7 -18 -33 -4 -44C8 -52 19 -39 13 -24C9 -13 5 -5 0 0Z";
const PETAL_VEIN = "M0 -5C2 -15 4 -25 2 -34";

function FrangipaniGroup({ transform }: { transform?: string }) {
  return (
    <g transform={transform}>
      {[0, 72, 144, 216, 288].map((deg) => (
        <g key={deg} transform={`rotate(${deg})`}>
          <path d={PETAL} vectorEffect="non-scaling-stroke" strokeWidth={1} />
          <path d={PETAL_VEIN} vectorEffect="non-scaling-stroke" strokeWidth={1} opacity={0.6} />
        </g>
      ))}
      <circle r="3.5" vectorEffect="non-scaling-stroke" strokeWidth={1} />
    </g>
  );
}

type SvgProps = { className?: string; style?: React.CSSProperties };

const base = {
  "aria-hidden": true,
  focusable: "false" as const,
  fill: "none",
  stroke: "currentColor",
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};
const line = { vectorEffect: "non-scaling-stroke" as const, strokeWidth: 1 };

const deco = (className = "") => `pointer-events-none select-none ${className}`;

export function LeafBranch({ className, style, leaves = 9, flower = false }: SvgProps & { leaves?: number; flower?: boolean }) {
  const b = branchPaths(leaves);
  return (
    <svg viewBox="0 0 160 360" className={deco(className)} style={style} {...base}>
      <path d={b.stem} {...line} />
      <path d={b.leaves} {...line} />
      {flower && (
        <FrangipaniGroup transform={`translate(${r(b.tip[0] + 6)} ${r(b.tip[1] + 14)}) scale(.36)`} />
      )}
    </svg>
  );
}

export function TropicalLeaf({ className, style, filled = false }: SvgProps & { filled?: boolean }) {
  const t = tropicalPaths();
  if (filled) {
    return (
      <svg viewBox="0 0 200 300" className={deco(className)} style={style} aria-hidden focusable="false">
        <path d={t.outline} fill="currentColor" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 200 300" className={deco(className)} style={style} {...base}>
      <path d={t.outline} {...line} />
      <path d={t.veins} {...line} opacity={0.75} />
    </svg>
  );
}

export function Frangipani({ className, style }: SvgProps) {
  return (
    <svg viewBox="-52 -54 104 104" className={deco(className)} style={style} {...base}>
      <FrangipaniGroup />
    </svg>
  );
}

/** A short horizontal stem ending in a small flower, for heading accents. */
export function Sprig({ className, style }: SvgProps) {
  const a: Pt = [4, 62];
  const b: Pt = [40, 70];
  const c: Pt = [78, 52];
  const d: Pt = [110, 24];
  let leaves = "";
  [0.18, 0.34, 0.5, 0.66].forEach((t, i) => {
    const { pt, angle } = cubic(a, b, c, d, t);
    const side = i % 2 === 0 ? -1 : 1;
    leaves += leaf(pt, angle + side * 0.95, 18 - i * 2, 8 - i);
  });
  return (
    <svg viewBox="0 0 130 80" className={deco(className)} style={style} {...base}>
      <path d={`M${p(a)}C${p(b)} ${p(c)} ${p(d)}`} {...line} />
      <path d={leaves} {...line} />
      <FrangipaniGroup transform="translate(114 20) scale(.24)" />
    </svg>
  );
}

/** A tropical leaf, a leaf branch and a frangipani composed for section corners. */
export function BotanicalCorner({ className, style }: SvgProps) {
  const t = tropicalPaths();
  const b = branchPaths(8, 1);
  return (
    <svg viewBox="0 0 340 340" className={deco(className)} style={style} {...base}>
      <g transform="translate(-6 34) rotate(-38 100 294) scale(.95)">
        <path d={t.outline} {...line} />
        <path d={t.veins} {...line} opacity={0.7} />
      </g>
      <g transform="translate(150 -40) rotate(58 84 356) scale(.82)">
        <path d={b.stem} {...line} />
        <path d={b.leaves} {...line} />
      </g>
      <FrangipaniGroup transform="translate(196 196) scale(.5) rotate(12)" />
      <FrangipaniGroup transform="translate(244 160) scale(.3) rotate(40)" />
    </svg>
  );
}

/** Hairline, flower, hairline: a quiet transition between content areas. */
export function FloralDivider({ className = "" }: { className?: string }) {
  return (
    <div className={deco(`flex items-center gap-4 text-gold ${className}`)} aria-hidden>
      <span className="h-px flex-1 bg-current opacity-40" />
      <Frangipani className="size-6 opacity-80" />
      <span className="h-px flex-1 bg-current opacity-40" />
    </div>
  );
}

/** Tiny filled leaf used as a list bullet. */
export function LeafBullet({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 12 12" className={deco(className)} aria-hidden focusable="false">
      <path d="M1.5 10.5C1.5 5 5 1.5 10.5 1.5C10.5 7 7 10.5 1.5 10.5Z" fill="currentColor" />
    </svg>
  );
}
