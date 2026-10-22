// Downloads the original Bali Silent Retreat assets into assets-src/images (not deployed).
// Then run `python scripts/optimize-images.py` to build the optimised copies in public/images.
import { mkdir, writeFile, access } from "node:fs/promises";
import path from "node:path";

const BASE = "https://www.balisilentretreat.com/wp-content/uploads/";
const FILES = [
  "2026/05/bali-silent-retreat-for-meditation-and-wellness-logo.webp",
  "2017/01/bali-silent-retreat-favicon.png",
  "2024/05/balisilentretreat-view-from-lodge-and-bungalows-2.jpg",
  "2024/05/balisilentretreat-the-view-rice-and-4-mtns-2.jpg",
  "2025/10/Final-Fix2-1500x630.jpg",
  "2020/09/bali-silent-retreat-view-3-sisters-mountains.jpg",
  "2024/05/balisilentretreat-the-view-rice-and-4-mtns-1030x824.jpg",
  "2025/10/Final-Fix2-1030x515.jpg",
  "2016/05/bali-silent-retreat-flower-1.jpg",
  "2016/05/bali-silent-retreat-octagon-tend-2.jpg",
  "2016/05/bali-silent-retreat-pradnya-2.jpg",
  "2024/12/Co-Work-Space.jpg",
  "2024/12/Co-Work-Space-2.jpg",
  "2017/03/bali-silent-retreat-ricefields-3.jpg",
  "2016/05/bali-silent-retreat-garden-to-table-5.jpg",
  "2016/05/bali-silent-retreat-ricefields-2.jpg",
  "2016/05/bali-silent-retreat-the-lodge-level-3-dining-hanging-out-space.jpg",
  "2016/05/bali-silent-retreat-mountain-range-and-rice-terrace-1.jpg",
  // Higher-resolution photos from the site's inner pages
  "2017/04/bali-silent-retreat-the-lodge-level-3-dining-2.jpg",
  "2019/03/bali-silent-retreat-bungalows.jpg",
  "2020/10/bali-silent-retreat-food-bowl.jpg",
  "2022/07/yoga-octagon-bale-1-bali-silent-retreat.jpg",
  "2017/04/bali-silent-retreat-juices.jpg",
  "2017/02/bali-silent-retreat-foods-salad.jpg",
  "2026/03/bali-silent-retreat-hot-spring-4a.jpg",
  // Quieter, sharper choices picked during the UI/UX audit
  "2017/02/bali-silent-retreat-crying-bench.jpg",
  "2025/10/Final-Fix2-2048x1024.jpg",
];

const outDir = path.join(process.cwd(), "assets-src", "images");
await mkdir(outDir, { recursive: true });

for (const file of FILES) {
  const dest = path.join(outDir, path.basename(file));
  try { await access(dest); console.log("skip", file); continue; } catch {}
  const res = await fetch(BASE + file, { headers: { "User-Agent": "Mozilla/5.0" } });
  if (!res.ok) { console.error("FAIL", res.status, file); continue; }
  await writeFile(dest, Buffer.from(await res.arrayBuffer()));
  console.log("ok", file);
}
